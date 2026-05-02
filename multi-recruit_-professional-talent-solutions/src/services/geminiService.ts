import { GoogleGenAI } from "@google/genai";
import { Candidate, Job } from "../types";

export class GeminiRecruiterService {
  private ai: any;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY || "";
    if (apiKey) {
      this.ai = new GoogleGenAI({ apiKey });
    }
  }

  async analyzeResume(resumeText: string, jobRequirements: string[]): Promise<any> {
    if (!this.ai) return this.mockAnalysis();

    const prompt = `
      Analyze this resume against the following job requirements:
      Requirements: ${jobRequirements.join(", ")}
      Resume Content: ${resumeText}

      Return a JSON object with:
      - score: 0-100 (match percentage)
      - matchedSkills: string[]
      - missingSkills: string[]
      - strengths: string[]
      - weaknesses: string[]
      - summary: Short text summary
      - recommendations: string[]
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });
      
      const text = response.text;
      if (!text) throw new Error("No response text");
      return JSON.parse(text);
    } catch (error) {
      console.error("AI Analysis failed", error);
      return this.mockAnalysis();
    }
  }

  async recruitmentChat(message: string, context: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]): Promise<string> {
    if (!this.ai) return "I'm sorry, I'm currently offline. How else can I help you with your recruitment needs?";

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...history.map(h => ({ role: h.role, parts: h.parts })),
          { role: 'user', parts: [{ text: `Context: ${context}\nUser: ${message}` }] }
        ],
        config: {
          systemInstruction: "You are HirePulse AI, an expert Recruitment Assistant. Answer professionally and concisely."
        }
      });

      return response.text || "I was unable to generate a response.";
    } catch (error) {
      console.error("Chat failed", error);
      return "I encountered an error while processing your request. Please try again.";
    }
  }

  async generateInterviewQuestion(role: string, level: string, context: string = ""): Promise<string> {
    if (!this.ai) return "Describe your experience with React and state management.";

    const prompt = `
      You are an interview simulator. Generate ONE challenging interview question for a ${level} level ${role} position.
      ${context ? `Context: ${context}` : ""}
      The question should be behavior or technical depending on the context.
      Respond ONLY with the question text.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      return response.text || "Tell me about a complex project you worked on recently.";
    } catch (error) {
      console.error("Failed to generate question", error);
      return "Describe your experience with React hooks.";
    }
  }

  async evaluateInterviewAnswer(question: string, answer: string, role: string): Promise<any> {
    if (!this.ai) {
      return {
        feedback: "Good answer, but you could provide more specific examples.",
        score: 75,
        strengths: ["Clear communication"],
        tips: ["Use the STAR method"]
      };
    }

    const prompt = `
      You are an interview evaluator. Evaluate the following answer to an interview question.
      Role: ${role}
      Question: ${question}
      Candidate Answer: ${answer}

      Return a JSON object with:
      - feedback: Detailed construction feedback (2-3 sentences)
      - score: 0-100
      - strengths: string[]
      - tips: string[]
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });
      const text = response.text;
      if (!text) throw new Error("No response text");
      return JSON.parse(text);
    } catch (error) {
      console.error("Evaluation failed", error);
      return {
        feedback: "Technical error in evaluation.",
        score: 0,
        strengths: [],
        tips: []
      };
    }
  }

  async matchCandidateToJob(candidate: Candidate, job: Job): Promise<any> {
    if (!this.ai) {
      return {
        matchScore: Math.floor(Math.random() * 30) + 60,
        reasoning: "Candidate shows strong proficiency in core tech stack.",
        matchedSkills: candidate.skills.slice(0, 3),
        missingSkills: job.requirements.filter(r => !candidate.skills.some(s => r.toLowerCase().includes(s.toLowerCase()))).slice(0, 2)
      };
    }

    const prompt = `
      Compare this candidate with this job posting.
      
      Job: ${job.title} at ${job.department}
      Requirements: ${job.requirements.join(", ")}
      
      Candidate: ${candidate.name}
      Skills: ${candidate.skills.join(", ")}
      Experience: ${candidate.experience} years
      
      Return a JSON object with:
      - matchScore: 0-100 (percentage)
      - reasoning: 1-2 sentence explanation
      - matchedSkills: string[] (skills the candidate HAS that the job needs)
      - missingSkills: string[] (skills the job needs that the candidate LACKS)
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });
      const text = response.text;
      return JSON.parse(text || "{}");
    } catch (error) {
      console.error("Match failed", error);
      return { matchScore: 0, reasoning: "Evaluation failed", matchedSkills: [], missingSkills: [] };
    }
  }

  async sourceCandidates(job: Job): Promise<Candidate[]> {
    if (!this.ai) return [];

    const prompt = `
      You are an expert technical sourcer. Based on the following job description, "source" (generate) 3-4 highly realistic candidate profiles that would be found on LinkedIn or GitHub.
      
      Job Title: ${job.title}
      Requirements: ${job.requirements.join(", ")}
      
      Return a JSON array of Candidate objects. Each object MUST have:
      - id: unique string starting with 'sourced_'
      - name: realistic full name
      - role: professional title
      - experience: number (years)
      - skills: string[]
      - score: number (0-100 match prediction)
      - status: "NEW" (CandidateStatus enum value)
      - aiAnalysis: 1 sentence on why discovered
      - email: realistic generated email
      - phone: realistic generated phone
      - avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=" + unique name
      - resumeFile: "sourced_resume.pdf"
      - education: { degree: string, institution: string, year: number }
      - experienceHistory: { company: string, role: string, period: string, description: string }[]
      - projects: { title: string, description: string, technologies: string[] }[]
      - personalDetails: { location: string, languages: string[] }
      - noticePeriod: number
      - expectedCTC: number
      - currentCTC: number
      - appliedDate: ISO date string
      - source: "LinkedIn" | "GitHub" (randomly assign based on candidate profile)
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });
      const text = response.text;
      if (!text) return [];
      return JSON.parse(text);
    } catch (error) {
      console.error("Sourcing failed", error);
      return [];
    }
  }

  async extractCandidateFromResume(resumeText: string): Promise<Partial<Candidate>> {
    if (!this.ai) return {};

    const prompt = `
      Extract candidate details from the following resume text.
      Resume: ${resumeText}

      Return a JSON object matching the Candidate interface:
      - name: string
      - role: string
      - experience: number (years)
      - skills: string[]
      - email: string
      - phone: string
      - education: { degree: string, institution: string, year: number }
      - experienceHistory: { company: string, role: string, period: string, description: string }[]
      - projects: { title: string, description: string, technologies: string[] }[]
      - personalDetails: { location: string, languages: string[] }
      - noticePeriod: number
      - currentCTC: number
      - expectedCTC: number
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });
      const text = response.text;
      return JSON.parse(text || "{}");
    } catch (error) {
      console.error("Extraction failed", error);
      return {};
    }
  }

  private mockAnalysis() {
    return {
      score: Math.floor(Math.random() * 40) + 60,
      matchedSkills: ['Java', 'React'],
      missingSkills: ['Kubernetes'],
      strengths: ['Relevant experience', 'Good education'],
      weaknesses: ['Notice period is long'],
      summary: 'Candidate matches most requirements but has a 90-day notice period.',
      recommendations: ['Schedule technical screening'],
    };
  }
}

export const recruiterAI = new GeminiRecruiterService();
