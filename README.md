## 🚀 Project Overview
Built an AI-powered job application automation system that parses job descriptions and generates tailored applications using LLMs and workflow automation.

## ⚙️ Key Features
- Extracts job requirements from descriptions
- Generates tailored CV and cover letters
- Automates workflows using APIs and orchestration tools
- Tracks applications in a structured database

## 🧠 Tech Stack
- Python / APIs
- LLM (OpenAI or similar)
- Workflow automation (n8n)
- Data storage (Notion / Sheets)

## 📊 Impact
- Reduced manual job application effort significantly
- Enabled faster and more personalized applications

# Ai-job-application-agent
End-to-end LLM-powered agent that transforms unstructured job descriptions into structured data and generates ATS-optimized cover letters using event-driven orchestration and human-in-the-loop design.
## System Flow
1. Job description is submitted via Notion or the Chrome extension
2. n8n triggers an event-driven workflow
3. LLM extracts structured attributes (role, company, skills)
4. LLM generates an ATS-optimized cover letter
5. Output is stored for review and reuse
## Setup (High level)
1. Import `n8n/workflow.json` into n8n
2. Configure OpenAI + Notion credentials in n8n
3. (Optional) Load the Chrome extension via Developer Mode
4. Paste a job description and run the workflow
