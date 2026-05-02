# HirePulse AI: Advanced Recruitment Agent

HirePulse AI is a state-of-the-art recruitment platform designed to automate and streamline the hiring process. Built with React 18, Tailwind CSS, and powered by Gemini AI, it provides recruiters with a powerful dashboard to manage candidates, jobs, and talent analytics.

## 🚀 Features

- **AI-Powered Screening**: Automated resume analysis and candidate ranking using Google's Gemini 1.5 Flash.
- **Candidate Detail View**: Comprehensive profile views including work history, projects, skills, and AI-generated insights.
- **Recruitment Dashboard**: Track active jobs, total candidates, and interview schedules at a glance.
- **Talent Analytics**: Visualized data on hiring trends and diversity metrics.
- **Indian Market Context**: Specialized handling for LPA salary structures, 30/60/90 day notice periods, and Tier-1 college recognition.
- **Responsive Design**: Polished, professional UI built with Tailwind CSS and Motion for smooth transitions.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Animations**: Motion (formerly Framer Motion)
- **Icons**: Lucide React
- **AI Engine**: Google Gemini API (@google/genai)
- **Language**: TypeScript

## 📂 Project Structure

- `src/components/`: Reusable UI components.
- `src/services/`: AI service integration (`geminiService.ts`).
- `src/constants.ts`: Mock data for candidates and jobs.
- `src/types.ts`: TypeScript interfaces and enums.
- `src/App.tsx`: Main application logic and routing.

## 🚦 Getting Started

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd recruitment-ai-agent
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env` file in the root and add your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
# recruitment-ai-agents
