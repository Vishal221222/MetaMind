from typing import Annotated, List, TypedDict
from langchain_core.messages import BaseMessage
from langgraph.graph.message import add_messages


class AgentState(TypedDict):
    messages: Annotated[List[BaseMessage], add_messages]  
    question: str                                         
    is_relevant: bool                                     
    topics: List[str]                                     
    retrieved_chunks: List[dict]                          
    answer: str                                           