from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from llm.ollama_llm import OllamaLLM
from services.proposal_service import ProposalService

app = FastAPI()

# Allow browser requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

llm = OllamaLLM(model="mistral")
service = ProposalService(llm)

class Job(BaseModel):
    title: str
    description: str
    budget: str = None

@app.post("/generate")
def generate(job: Job):
    proposal = service.generate(job.dict())
    return {"proposal": proposal}