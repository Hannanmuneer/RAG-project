import dotenv from "dotenv"
dotenv.config();
import {Pinecone} from "@pinecone-database/pinecone"


const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
});

await pc.createIndex({
    name: "rag-vectors",
    dimension: 1024,
    metric: "cosine",
    spec: {
        serverless: {
            cloud: "aws",
            region: "us-east-1"
        }
    },
    waitUntilReady: true
});
