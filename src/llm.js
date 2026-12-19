import dotenv from "dotenv"
dotenv.config()
import { ChatGroq } from "@langchain/groq"

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
    // temperature: 0,
    // maxTokens: undefined,
    // maxRetries: 2,
    //  other params...
})


const llmresponse = async (prompt) => {
    const aiMsg = await llm.invoke([
        {
            role: "system",
            content: "You are a helpful assistant.",
        },
        { role: "user", content: prompt },
    ]);
    return aiMsg.content;
}

export default llmresponse;