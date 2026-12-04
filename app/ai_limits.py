import asyncio
import math
import time
from collections import deque

from starlette.responses import JSONResponse


class AIRequestLimits:
    def __init__(
        self,
        app,
        per_minute=20,
        per_day=100,
        concurrent=3,
    ):
        self.app = app
        self.per_minute = per_minute
        self.per_day = per_day
        self.concurrent = concurrent

        self.minute_requests = deque()
        self.day_requests = deque()
        self.active = 0
        self.lock = asyncio.Lock()

    async def __call__(self, scope, receive, send):
        path = scope.get("path", "").rstrip("/")

        protected = (
            scope["type"] == "http"
            and scope.get("method") == "POST"
            and (
                path == "/api/chat"
                or path.startswith("/api/learn/")
            )
        )

        if not protected:
            await self.app(scope, receive, send)
            return

        rejection = None
        retry_after = 1

        async with self.lock:
            now = time.monotonic()

            while (
                self.minute_requests
                and now - self.minute_requests[0] >= 60
            ):
                self.minute_requests.popleft()

            while (
                self.day_requests
                and now - self.day_requests[0] >= 86400
            ):
                self.day_requests.popleft()

            if len(self.day_requests) >= self.per_day:
                rejection = (
                    "The demo has reached its shared daily AI limit. "
                    "Please return later."
                )
                retry_after = math.ceil(
                    86400 - (now - self.day_requests[0])
                )

            elif len(self.minute_requests) >= self.per_minute:
                rejection = (
                    "The demo is receiving too many AI requests. "
                    "Please wait a minute and try again."
                )
                retry_after = math.ceil(
                    60 - (now - self.minute_requests[0])
                )

            elif self.active >= self.concurrent:
                rejection = (
                    "All AI slots are currently busy. "
                    "Please try again shortly."
                )
                retry_after = 5

            else:
                self.minute_requests.append(now)
                self.day_requests.append(now)
                self.active += 1

        if rejection:
            response = JSONResponse(
                status_code=429,
                content={"detail": rejection},
                headers={"Retry-After": str(max(1, retry_after))},
            )
            await response(scope, receive, send)
            return

        try:
            # For streaming chat, this stays active until streaming ends.
            await self.app(scope, receive, send)
        finally:
            async with self.lock:
                self.active -= 1