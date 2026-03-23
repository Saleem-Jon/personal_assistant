function extractJobData() {
    const title =
        document.querySelector("h1")?.innerText?.trim() ||
        document.querySelector('[data-test="job-title"]')?.innerText?.trim() ||
        "";

    let description = "";

    // Try multiple possible selectors
    const selectors = [
        '[data-test="job-description"]',
        '[itemprop="description"]',
        "section[data-qa='job-description']",
        "div[class*='description']"
    ];

    for (const sel of selectors) {
        const el = document.querySelector(sel);
        if (el && el.innerText.trim().length > 50) {
            description = el.innerText.trim();
            break;
        }
    }

    return {
        title,
        description,
        budget: "Not specified"
    };
}

function createButton() {
    const button = document.createElement("button");

    button.innerText = "🤖 Generate Proposal";
    button.style.position = "fixed";
    button.style.bottom = "20px";
    button.style.right = "20px";
    button.style.zIndex = "9999";
    button.style.padding = "12px 16px";
    button.style.background = "#14a800";
    button.style.color = "#fff";
    button.style.border = "none";
    button.style.borderRadius = "8px";
    button.style.cursor = "pointer";
    button.style.fontSize = "14px";
    button.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";

    button.onclick = async () => {
        const job = extractJobData();
        console.log("EXTRACTED JOB:", job);
        showPanel("Generating proposal...");

        try {
            const response = await fetch("http://localhost:8000/generate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(job)
            });

            const data = await response.json();

            showPanel(data.proposal || "Error generating proposal");
        } catch (err) {
            showPanel("Error: " + err.message);
        }
    };

    return button;
}

function showPanel(text) {
    let panel = document.getElementById("ai-proposal-panel");

    if (!panel) {
        panel = document.createElement("div");
        panel.id = "ai-proposal-panel";
        panel.style.position = "fixed";
        panel.style.top = "20px";
        panel.style.right = "20px";
        panel.style.width = "400px";
        panel.style.height = "500px";
        panel.style.overflowY = "auto";
        panel.style.background = "#fff";
        panel.style.border = "1px solid #ccc";
        panel.style.borderRadius = "10px";
        panel.style.padding = "10px";
        panel.style.zIndex = "10000";
        panel.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";

        document.body.appendChild(panel);
    }

    panel.innerText = text;
}

// Prevent duplicate injection
if (!document.getElementById("ai-proposal-button")) {
    const button = createButton();
    button.id = "ai-proposal-button";
    document.body.appendChild(button);
}