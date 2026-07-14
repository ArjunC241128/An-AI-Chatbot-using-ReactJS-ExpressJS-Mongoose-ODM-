import "dotenv/config";

const getOpenAIResponse = async (message) => {
    try {
        const response = await fetch(
            "https://api.openai.com/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: "gpt-4o", // double-check this matches a real model on your OpenAI account
                    messages: [
                        {
                            role: "user",
                            content: message
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || "OpenAI API request failed");
        }

        return data.choices[0].message.content;

    } catch (err) {
        console.error("OpenAI API error:", err);
        throw err;
    }
};

export default getOpenAIResponse;