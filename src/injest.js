import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PineconeStore } from '@langchain/pinecone';

import { embeddings, pineconeindex } from './pinecone.js';

try {
    const loader = new PDFLoader("./data/test.pdf");

    const documents = await loader.load();

    console.log("PDF loaded:", documents.length);

    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 500,
        chunkOverlap: 100,
    });

    const chunks = await splitter.splitDocuments(documents);

    console.log("Chunks created:", chunks.length);

    await PineconeStore.fromDocuments(chunks, embeddings, {
        pineconeIndex: pineconeindex,
    });

    console.log("Chunks stored in Pinecone successfully!");

} catch (error) {
    console.error("RAG ingestion error:", error);
}