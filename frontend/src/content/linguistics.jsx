import { Link } from 'react-router-dom';

export default function Content8() {
  return (
    <>
      <section id="intro" className="section">
        <h2>
          {"What is Linguistics?"}
        </h2>
        <p>
          {"Linguistics is the systematic and scientific study of language. It studies how humans produce sounds, build words, create sentences, express meaning, use language in society, and understand communication."}
        </p>
        <p>
          {"Linguistics does not only study one language like English, Hindi, or French. It studies the structure and nature of all human languages. It asks questions like: How do children learn language? Why do languages change? How do accents develop? How does meaning work? How does the brain process language?"}
        </p>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Language Structure"}
            </h3>
            <p>
              {"Linguistics studies how sounds, words, phrases, and sentences are organized into meaningful communication."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Human Communication"}
            </h3>
            <p>
              {"It explains how people use language to share ideas, emotions, identity, culture, and social meaning."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Language and Mind"}
            </h3>
            <p>
              {"Linguistics also studies how the brain understands, stores, and produces language."}
            </p>
          </div>
        </div>
      </section>
      <section id="branches" className="section">
        <h2>
          {"Major Branches of Linguistics"}
        </h2>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Phonetics"}
            </h3>
            <p>
              {"Phonetics studies speech sounds. It explains how sounds are produced by the mouth, tongue, lips, vocal cords, and airflow."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Phonology"}
            </h3>
            <p>
              {"Phonology studies how sounds function inside a language. It focuses on sound patterns, rules, and differences that change meaning."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Morphology"}
            </h3>
            <p>
              {"Morphology studies word formation. It looks at roots, prefixes, suffixes, and how words are built from smaller meaningful units."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Syntax"}
            </h3>
            <p>
              {"Syntax studies sentence structure. It explains how words are arranged to form grammatically correct sentences."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Semantics"}
            </h3>
            <p>
              {"Semantics studies meaning. It explains how words, phrases, and sentences carry meaning."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Pragmatics"}
            </h3>
            <p>
              {"Pragmatics studies meaning in real-life context. It explains how people understand indirect meaning, tone, intention, and situation."}
            </p>
          </div>
        </div>
      </section>
      <section id="concepts" className="section">
        <h2>
          {"Key Concepts in Linguistics"}
        </h2>
        <div className="comparison-grid">
          <div className="comparison-card">
            <h3>
              {"Language"}
            </h3>
            <p>
              {"Language is a structured system of communication using sounds, symbols, words, grammar, and meaning."}
            </p>
          </div>
          <div className="comparison-card">
            <h3>
              {"Sign"}
            </h3>
            <p>
              {"A sign connects a form with meaning. For example, the word “tree” is a sound/written form connected to the idea of a tree."}
            </p>
          </div>
          <div className="comparison-card">
            <h3>
              {"Grammar"}
            </h3>
            <p>
              {"Grammar is the system of rules that controls how words and sentences are formed in a language."}
            </p>
          </div>
          <div className="comparison-card">
            <h3>
              {"Dialect"}
            </h3>
            <p>
              {"A dialect is a variety of a language spoken by a particular region or social group."}
            </p>
          </div>
          <div className="comparison-card">
            <h3>
              {"Accent"}
            </h3>
            <p>
              {"Accent refers to the pronunciation style of a speaker, often influenced by region, language background, or social identity."}
            </p>
          </div>
          <div className="comparison-card">
            <h3>
              {"Code-Switching"}
            </h3>
            <p>
              {"Code-switching happens when a speaker moves between two or more languages or dialects in conversation."}
            </p>
          </div>
        </div>
      </section>
      <section className="section process-section" id="how-language-works">
        <h2>
          {"How Language Works"}
        </h2>
        <div className="process-grid">
          <div className="process-card">
            <h3>
              {"Sound Production"}
            </h3>
            <p>
              {"Humans produce speech sounds using lungs, vocal cords, tongue, lips, teeth, and mouth position."}
            </p>
          </div>
          <div className="process-card">
            <h3>
              {"Sound Patterning"}
            </h3>
            <p>
              {"Every language organizes sounds in specific ways. Some sound combinations are allowed, while others are not."}
            </p>
          </div>
          <div className="process-card">
            <h3>
              {"Word Formation"}
            </h3>
            <p>
              {"Words are formed from meaningful parts. For example, “unhappy” has “un-” and “happy”."}
            </p>
          </div>
          <div className="process-card">
            <h3>
              {"Sentence Building"}
            </h3>
            <p>
              {"Words combine into phrases and sentences using grammar and word-order rules."}
            </p>
          </div>
          <div className="process-card">
            <h3>
              {"Meaning Creation"}
            </h3>
            <p>
              {"Words and sentences express meaning, but meaning also depends on context and speaker intention."}
            </p>
          </div>
          <div className="process-card">
            <h3>
              {"Social Use"}
            </h3>
            <p>
              {"Language changes depending on situation, culture, politeness, identity, and relationship between speakers."}
            </p>
          </div>
        </div>
      </section>
      <section id="methods" className="section">
        <h2>
          {"Research Methods in Linguistics"}
        </h2>
        <p>
          {"Linguists study language using observation, recordings, experiments, grammar analysis, fieldwork, surveys, and computational tools."}
        </p>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Fieldwork"}
            </h3>
            <p>
              {"Linguists work with speakers of a language to document pronunciation, vocabulary, grammar, stories, and cultural usage."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Speech Recording"}
            </h3>
            <p>
              {"Speech is recorded and analyzed to study pronunciation, pitch, rhythm, stress, and accent patterns."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Corpus Analysis"}
            </h3>
            <p>
              {"A corpus is a large collection of spoken or written language. Linguists use it to study real language patterns."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Experimental Linguistics"}
            </h3>
            <p>
              {"Experiments are used to study how people understand sounds, words, sentences, and meaning."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Comparative Method"}
            </h3>
            <p>
              {"This method compares related languages to reconstruct their historical connections and earlier forms."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Computational Analysis"}
            </h3>
            <p>
              {"Computers are used to analyze language data, build language models, process text, and study patterns."}
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="language-levels">
        <h2>
          {"Language Levels"}
        </h2>
        <p>
          {"Linguistics often studies language in layers. Each layer explains a different part of how communication works."}
        </p>
        <div className="timeline-wrapper">
          <div className="timeline-line">
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot">
              </div>
              <h3>
                {"Phonetics"}
              </h3>
              <p>
                {"Studies physical speech sounds and how humans produce and hear them."}
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot">
              </div>
              <h3>
                {"Phonology"}
              </h3>
              <p>
                {"Studies sound systems and sound patterns inside a language."}
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot">
              </div>
              <h3>
                {"Morphology"}
              </h3>
              <p>
                {"Studies word parts and how words are formed."}
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot">
              </div>
              <h3>
                {"Syntax"}
              </h3>
              <p>
                {"Studies sentence structure and grammar rules."}
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot">
              </div>
              <h3>
                {"Semantics"}
              </h3>
              <p>
                {"Studies literal meaning of words and sentences."}
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot">
              </div>
              <h3>
                {"Pragmatics"}
              </h3>
              <p>
                {"Studies meaning in context, intention, and real communication."}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="language-and-society">
        <h2>
          {"Language and Society"}
        </h2>
        <div className="resource-box">
          <h3>
            {"Sociolinguistics"}
          </h3>
          <p>
            {"Sociolinguistics studies how language is shaped by society. It explains why people speak differently based on region, class, age, gender, profession, identity, education, and social situation."}
          </p>
          <div className="quick-list">
            <p>
              <strong>
                {"Regional Variation:"}
              </strong>
              {" People from different regions may use different accents, words, and grammar."}
            </p>
            <p>
              <strong>
                {"Social Identity:"}
              </strong>
              {" Language can express identity, community, class, gender, and belonging."}
            </p>
            <p>
              <strong>
                {"Formal vs Informal Speech:"}
              </strong>
              {" People change language style depending on situation."}
            </p>
            <p>
              <strong>
                {"Language Prestige:"}
              </strong>
              {" Some language varieties are treated as more powerful or respected socially."}
            </p>
            <p>
              <strong>
                {"Language Change:"}
              </strong>
              {" Languages constantly evolve through social contact, technology, migration, and culture."}
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="language-acquisition">
        <h2>
          {"Language Acquisition"}
        </h2>
        <p>
          {"Language acquisition studies how humans learn language. Children acquire language naturally by listening, interacting, and discovering patterns in speech around them."}
        </p>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"First Language Acquisition"}
            </h3>
            <p>
              {"Children learn their first language naturally without formal teaching. They gradually learn sounds, words, grammar, and meaning."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Second Language Learning"}
            </h3>
            <p>
              {"Learning another language often involves conscious study, practice, vocabulary, grammar, listening, speaking, reading, and writing."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Critical Period"}
            </h3>
            <p>
              {"Some linguists argue that there is an ideal age range during which language learning is easier and more natural."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Input and Interaction"}
            </h3>
            <p>
              {"Language learning improves when learners receive meaningful language input and interact with others."}
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="applications-of-linguistics">
        <h2>
          {"Applications of Linguistics"}
        </h2>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Language Teaching"}
            </h3>
            <p>
              {"Linguistics helps teachers design better methods for teaching grammar, pronunciation, vocabulary, speaking, and writing."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Translation"}
            </h3>
            <p>
              {"Linguistics helps translators understand meaning, context, grammar, culture, and communication style."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Speech Therapy"}
            </h3>
            <p>
              {"Linguistic knowledge helps diagnose and treat speech, language, and communication disorders."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Forensic Linguistics"}
            </h3>
            <p>
              {"Language analysis can help in legal cases, authorship identification, threat analysis, and courtroom communication."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Artificial Intelligence"}
            </h3>
            <p>
              {"Linguistics supports natural language processing, chatbots, speech recognition, translation systems, and text analysis."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Language Documentation"}
            </h3>
            <p>
              {"Linguists document endangered languages by recording grammar, vocabulary, stories, songs, and cultural knowledge."}
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="important-linguists">
        <h2>
          {"Important Linguists"}
        </h2>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Ferdinand de Saussure"}
            </h3>
            <p>
              {"Known as a founder of modern linguistics. He introduced important ideas about signs, structure, langue, and parole."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Noam Chomsky"}
            </h3>
            <p>
              {"Developed generative grammar and argued that humans have an innate capacity for language."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Roman Jakobson"}
            </h3>
            <p>
              {"Contributed to phonology, structuralism, communication theory, and the study of language functions."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"William Labov"}
            </h3>
            <p>
              {"A major figure in sociolinguistics who studied language variation and change in society."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Edward Sapir"}
            </h3>
            <p>
              {"Studied language, culture, and thought. His work influenced linguistic anthropology."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Leonard Bloomfield"}
            </h3>
            <p>
              {"An important structural linguist who focused on scientific description of language."}
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="common-misconceptions">
        <h2>
          {"Common Misconceptions"}
        </h2>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"“Linguistics means learning many languages.”"}
            </h3>
            <p>
              {"Linguists may know many languages, but linguistics mainly studies how language works scientifically."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"“Some languages have no grammar.”"}
            </h3>
            <p>
              {"Every natural language has grammar. Grammar simply means the system of rules speakers use."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"“Dialects are wrong language.”"}
            </h3>
            <p>
              {"Dialects are systematic language varieties. They are not “bad” or “incorrect” versions of a language."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"“Language never changes.”"}
            </h3>
            <p>
              {"Language changes constantly because of culture, technology, migration, social contact, and new generations."}
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="quick-glossary">
        <h2>
          {"Quick Glossary"}
        </h2>
        <div className="glossary-grid">
          <div className="glossary-item">
            <h3>
              {"Phoneme"}
            </h3>
            <p>
              {"The smallest sound unit that can change meaning in a language."}
            </p>
          </div>
          <div className="glossary-item">
            <h3>
              {"Morpheme"}
            </h3>
            <p>
              {"The smallest meaningful unit of language."}
            </p>
          </div>
          <div className="glossary-item">
            <h3>
              {"Syntax"}
            </h3>
            <p>
              {"The study of sentence structure and word order."}
            </p>
          </div>
          <div className="glossary-item">
            <h3>
              {"Semantics"}
            </h3>
            <p>
              {"The study of meaning in language."}
            </p>
          </div>
          <div className="glossary-item">
            <h3>
              {"Pragmatics"}
            </h3>
            <p>
              {"The study of meaning in context."}
            </p>
          </div>
          <div className="glossary-item">
            <h3>
              {"Dialect"}
            </h3>
            <p>
              {"A language variety used by a particular region or group."}
            </p>
          </div>
        </div>
      </section>
      <section id="books" className="section">
        <h2>
          {"Recommended Books"}
        </h2>
        <p>
          {"These books are useful for beginners, students, and anyone interested in language, grammar, meaning, society, and communication."}
        </p>
        <div className="book-grid">
          <div className="book-card">
            <span className="level">
              {"Beginner"}
            </span>
            <h3>
              {"The Study of Language"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" George Yule"}
            </p>
            <p>
              {"A beginner-friendly introduction to major areas of linguistics including sounds, grammar, meaning, and language change."}
            </p>
            <a href="https://www.bing.com/ck/a?!&amp;&amp;p=2d2843034601aae63af6cfa56d90fb18580f9bf2bb65ac18a43e196b35ad1fd0JmltdHM9MTc3ODI4NDgwMA&amp;ptn=3&amp;ver=2&amp;hsh=4&amp;fclid=0d94124d-cd85-6eba-13f4-0435cc776fc0&amp;psq=the+study+of+language+pdf&amp;u=a1aHR0cHM6Ly9hcmNoaXZlLm9yZy9kb3dubG9hZC90aGUtc3R1ZHktb2YtbGFuZ3VhZ2UtOHRoLWVkaXRpb24tZ2VvcmdlLXl1bGUvVGhlJTIwU3R1ZHklMjBvZiUyMExhbmd1YWdlJTIwOHRoJTIwRWRpdGlvbiUyMC0lMjBHZW9yZ2UlMjBZdWxlLnBkZg" target="_blank" className="download-btn">
              {"Read More"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Beginner"}
            </span>
            <h3>
              {"How Language Works"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" David Crystal"}
            </p>
            <p>
              {"A clear and engaging explanation of how language functions in human life."}
            </p>
            <a href="https://www.bing.com/ck/a?!&amp;&amp;p=127be8225234c7b6aff2ec7d4c36553592e65324dc5211e1d7c87cc0f2dbf5caJmltdHM9MTc3ODI4NDgwMA&amp;ptn=3&amp;ver=2&amp;hsh=4&amp;fclid=0d94124d-cd85-6eba-13f4-0435cc776fc0&amp;psq=how+language+works+pdf+free&amp;u=a1aHR0cDovL2xpYnJhcnkudW5pc2VsLmVkdS5teS9lcXVpcC11bmlzZWwvY3VzdG9tL2Vib29rX2NhdGFsb2cvSG93TGFuZ3VhZ2VzV29yazJlZC5wZGY" target="_blank" className="download-btn">
              {"Read More"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Intermediate"}
            </span>
            <h3>
              {"Language Files"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Ohio State University Linguistics Department"}
            </p>
            <p>
              {"A structured textbook covering phonetics, phonology, morphology, syntax, semantics, and language variation."}
            </p>
            <a href="https://archive.org/details/languagefilesmat0000unse_b2k1" target="_blank" className="download-btn">
              {"Read More"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Intermediate"}
            </span>
            <h3>
              {"Aspects of the Theory of Syntax"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Noam Chomsky"}
            </p>
            <p>
              {"A major work in generative grammar and theoretical linguistics."}
            </p>
            <a href="https://archive.org/details/aspectsoftheoryo00chom" target="_blank" className="download-btn">
              {"Read More"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Advanced"}
            </span>
            <h3>
              {"Course in General Linguistics"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Ferdinand de Saussure"}
            </p>
            <p>
              {"A foundational text in modern linguistics, structuralism, and semiotics."}
            </p>
            <a href="https://archive.org/details/courseingenerall00saus" target="_blank" className="download-btn">
              {"Read More"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Advanced"}
            </span>
            <h3>
              {"Sociolinguistic Patterns"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" William Labov"}
            </p>
            <p>
              {"A classic book on language variation, social patterns, and language change."}
            </p>
            <a href="https://archive.org/details/sociolinguisticp00will" target="_blank" className="download-btn">
              {"Read More"}
            </a>
          </div>
        </div>
      </section>
      <section className="section" id="mini-quiz">
        <h2>
          {"Mini Quiz"}
        </h2>
        <div className="quiz-box">
          <div className="quiz-item">
            <h3>
              {"1. What does linguistics study?"}
            </h3>
            <p>
              {"Linguistics studies language scientifically, including sound, grammar, meaning, communication, society, and the mind."}
            </p>
          </div>
          <div className="quiz-item">
            <h3>
              {"2. What is the difference between phonetics and phonology?"}
            </h3>
            <p>
              {"Phonetics studies physical speech sounds, while phonology studies how sounds function in a particular language system."}
            </p>
          </div>
          <div className="quiz-item">
            <h3>
              {"3. What is pragmatics?"}
            </h3>
            <p>
              {"Pragmatics is the study of meaning in context, including intention, situation, tone, and indirect meaning."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
