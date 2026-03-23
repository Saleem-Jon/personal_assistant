document.getElementById("generate").addEventListener("click", () => {
    const output = document.getElementById("output");
    output.value = "Generating proposal...";

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, { action: "GET_JOB_DATA" }, (job) => {

            if (!job || !job.title) {
                output.value = "Failed to extract job data.";
                return;
            }

            chrome.runtime.sendMessage({
                action: "GENERATE_PROPOSAL",
                job: job
            }, (response) => {
                if (response?.proposal) {
                    output.value = response.proposal;
                } else {
                    output.value = "Error: " + (response?.error || "Unknown error");
                }
            });

        });
    });
});