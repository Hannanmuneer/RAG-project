import dotenv from 'dotenv';
dotenv.config();
import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeStore,PineconeEmbeddings } from '@langchain/pinecone';



export const embeddings = new PineconeEmbeddings({
    // model: "openai/gpt-oss-120b",
    model: "multilingual-e5-large",
    apiKey: process.env.PINECONE_API_KEY,
})

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
}); 


export const pineconeindex = pc.index( process.env.PINECONE_INDEX ); 




export const getvectorstore = () => {
    return PineconeStore.fromExistingIndex(embeddings, { pineconeIndex: pineconeindex,  }); 
}



