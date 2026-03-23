def build_proposal_prompt(job):
    return f"""
You are an expert Upwork freelancer specializing in AI automation and systems integration.

Write a highly tailored proposal based ONLY on the job details below.

CRITICAL INSTRUCTIONS:
- Do NOT write generic proposals
- Refer to specific requirements in the job description
- Mention relevant technical approaches
- Show understanding of the client's problem
- Keep it natural and human-like
- Avoid filler phrases

Job Title:
{job['title']}

Job Description:
{job['description']}

Budget:
{job.get('budget', 'Not specified')}

Structure:
1. Strong personalized opening
2. Brief understanding of the problem
3. Relevant experience / approach
4. Suggested solution
5. Call to action

Keep it between 150–250 words.
"""