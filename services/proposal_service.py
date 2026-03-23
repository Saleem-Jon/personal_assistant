from prompts.proposal import build_proposal_prompt

class ProposalService:
    def __init__(self, llm):
        self.llm = llm

    def generate(self, job):
        prompt = build_proposal_prompt(job)
        return self.llm.generate(prompt)

    def stream(self, job):
        prompt = build_proposal_prompt(job)
        return self.llm.stream(prompt)