from llm.ollama_llm import OllamaLLM
from services.proposal_service import ProposalService

def main():
    llm = OllamaLLM(model="mistral")
    service = ProposalService(llm)

    job = {
        "title": "Build AI chatbot for customer support",
        "description": "We need a chatbot using GPT-like models to handle customer queries...",
        "budget": "$500"
    }

    print("\n=== GENERATING PROPOSAL (STREAMING) ===\n")

    for chunk in service.stream(job):
        print(chunk, end="", flush=True)

    print("\n")

if __name__ == "__main__":
    main()