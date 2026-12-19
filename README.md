# RAG Project: Chat with Your PDF

A simple **Retrieval-Augmented Generation (RAG)** pipeline built with Node.js. It reads a PDF, stores its content as vector embeddings in Pinecone, and answers questions about it using an LLM (Groq), strictly based on the document's content.

## How It Works

```
PDF -> Split into chunks -> Embeddings (Pinecone) -> Vector DB (Pinecone)
                                                          |
Question -> Similarity search (top 3 chunks) -> Prompt + context -> LLM (Groq) -> Answer
```

1. **Ingest**: `injest.js` loads the PDF, splits it into 500-character chunks (100 overlap), converts them into embeddings and stores them in Pinecone.
2. **Retrieve**: `ask.js` converts your question into an embedding and fetches the 3 most similar chunks.
3. **Generate**: The chunks are passed as context to the LLM, which is instructed to answer only from that context.

## Tech Stack

| Package | Purpose |
|---|---|
| `langchain`, `@langchain/core` | Core framework for building the LLM pipeline |
| `@langchain/community` | PDF loader (`PDFLoader`) |
| `pdf-parse` | Extracts text from PDF files |
| `@langchain/textsplitters` | Splits text into chunks (`RecursiveCharacterTextSplitter`) |
| `@pinecone-database/pinecone` | Pinecone client (create index, connect) |
| `@langchain/pinecone` | Pinecone vector store + embeddings (`multilingual-e5-large`) |
| `@langchain/groq` | Groq LLM integration (`openai/gpt-oss-120b`) |
| `dotenv` | Loads environment variables from `.env` |
| `express` | Reserved for building an API / web server (optional) |

## Project Structure

```
.
├── createindex.js   # One-time: creates the Pinecone index (1024 dims, cosine)
├── injest.js        # Loads PDF, chunks it, stores embeddings in Pinecone
├── ask.js           # Asks a question and prints the AI answer
├── pinecone.js      # Pinecone client, embeddings and vector store helpers
├── llm.js           # Groq LLM wrapper
├── index.js         # Entry point (empty, for future API server)
├── data/
│   └── test.pdf     # Your PDF document
└── package.json
```

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create a `.env` file

```env
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX=rag-vectors
GROQ_API_KEY=your_groq_api_key
```

### 3. Add your PDF

Put your PDF at `data/test.pdf` (or change the path in `injest.js`).

### 4. Run

```bash
# Step 1: create the index (only once)
node createindex.js

# Step 2: ingest the PDF
node injest.js

# Step 3: ask a question (edit the `question` variable in ask.js)
node ask.js
```

## Example

**Question:** Is a direct manager allowed to vote on the promotion jury?

**Answer:** No. Direct managers are strictly barred from voting on the promotion jury.

## Use Cases

- Company policy / HR handbook chatbot
- Study assistant for notes, books and research papers
- Customer support bot over product manuals or FAQs
- Legal or contract document Q&A
- Internal knowledge base search

## Notes

- The Pinecone index dimension (`1024`) must match the embedding model (`multilingual-e5-large`).
- The prompt tells the model to answer only from the provided context to reduce hallucination.
- To change the number of retrieved chunks, edit `similaritySearch(question, 3)` in `ask.js`.

## Possible Improvements

- Add an Express API endpoint (`/ask`) and a simple frontend
- Support multiple PDFs and namespaces
- Show source page numbers with each answer
- Add chat history / conversation memory

## License

ISC