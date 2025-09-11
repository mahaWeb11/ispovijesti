import dotenv from "dotenv"
import fetch from "node-fetch"

dotenv.config()

const HF_API_KEY = process.env.HUGGINGFACE_API_KEY
const HF_MODEL = "facebook/roberta-hate-speech-dynabench-r4-target"

const bannedWords = [
  "ubij se",
  "ubiti",
  "idiot",
  "smeće",
  "mrzim",
  "glupe",
  "bezvrijedne",
  "niko te ne voli"
];

export async function isInappropriate(text) {
    const lowered = text.toLowerCase();

    if (bannedWords.some(word => lowered.includes(word))) {
        console.log("Blocked by keyword filter:", text);
        return true;
    }

    try {
        const res = await fetch(`https://api-inference.huggingface.co/models/${HF_MODEL}`,
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${HF_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ inputs: text })
            }
        )

        const result = await res.json()

        if (Array.isArray(result) && result[0]) {
            const toxicScore = result[0].find(r => r.label.toLowerCase().includes("toxic"))?.score || 0;
            
            return toxicScore > 0.5; 
        }

        console.error("HF response:", result);
        return false;
    } catch (error) {
        console.error("HF API error: ", err);
        return false;
    }
}