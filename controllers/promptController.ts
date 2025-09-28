import OpenAI from "openai";

const client = new OpenAI({
    baseURL: "http://localhost:11434/v1",
    apiKey: "ollama"
})
export const setPrompt = async (req, res) => {
    const {body} = req;

    if(!body.prompt || body.prompt === ""){
        res.status(409);
        res.write("Prompt wasnt provided")
        res.end();
        return;
    }

    res.setHeader("Content-Type", "text/plain");
    res.setHeader("Transfer-Encoding", "chunked") // para chunkearlo

    const stream = await client.chat.completions.create({
        messages: [{
            role: "user",
            content: body.prompt
        }],
        model: "deepseek-r1:1.5b",
        stream: true, /// a medida que genere la respuesta la va pasando.
    })

    for await (const chunk of stream){
        const content = chunk.choices[0].delta.content

        res.write(content);
    }

    res.end();
}