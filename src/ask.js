import llmresponse from "./llm.js";
import { getvectorstore } from "./pinecone.js";


let question = "Is a direct manager allowed to vote on the promotion jury?";

let verctorstore = await getvectorstore()

let relevantDocs = await verctorstore.similaritySearch(question, 3)

const context = relevantDocs.map(doc => doc.pageContent).join("\n\n");

const prompt = `Answer strictly using only the provided context. Do not add assumptions, examples, or extra rules that are not explicitly mentioned in the text.
Context: ${context}\n\nQuestion: ${question}\n\nAnswer:`;


const response = await llmresponse(prompt);

console.log("AI Response:", response);