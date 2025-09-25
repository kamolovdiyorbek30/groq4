let input = document.querySelector("input");
let textarea = document.querySelector("textarea");

async function getDataFromAi(prompt) {
    let request = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": "Bearer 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",
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "model": "x-ai/grok-4-fast:free",
            "messages": [
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "text",
                            "text": prompt
                        }
                    ]
                }
            ]
        })
    });

    let response = await request.json();
    return response.choices[0].message.content;
}

input.addEventListener("keydown", async (e) => {
    let prompt = document.querySelector("input").value;
    if (e.keyCode === 13) {
        textarea.innerHTML = "Iltimos kuting... Grok o'ylamoqda...";
        input.value = "";

        let javob = await getDataFromAi(prompt);
        textarea.innerHTML = "";
        let index = 0;
        let interval = setInterval(() => {
            textarea.innerHTML += javob[index];
            index++;
            if (index === javob.length) clearInterval(interval);
        }, 10);
    }
});

