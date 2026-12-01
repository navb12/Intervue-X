const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenAI } = require('@google/genai');

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Initialize Google Gen AI
// Make sure GEMINI_API_KEY is in your .env file
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/review', async (req, res) => {
  try {
    const { category, topic, prompt, transcript, duration } = req.body;

    if (!transcript || transcript.trim().length === 0) {
        // Return default empty feedback
        return res.json({
            category, topic, prompt, transcript, duration,
            fluencyScore: 5.0, contentScore: 4.5, overallScore: 4.8,
            feedback: {
                strengths: ["Attempted the challenge under live timing constraints."],
                improvements: ["No spoken audio or transcript was detected during the recording window.", "Ensure microphone permissions are granted and speak clearly into your mic."],
                tips: ["Try jotting 2 or 3 bullet points during the 1-minute thinking period before speaking."]
            }
        });
    }

    const systemPrompt = `You are a tough but fair interview coach assessing a candidate's verbal response to an interview question.
The candidate was asked to speak about the following topic: "${topic}" in the category of "${category}".
Here is the transcript of their response (which took around ${duration}):

"${transcript}"

Provide a highly structured and constructive evaluation in strict JSON format. 
You must score their fluency (smoothness, pacing, hesitation) and content (accuracy, depth, structure) on a scale of 1.0 to 10.0.
Also provide 1-3 specific strengths, 1-3 specific areas for improvement, and 1-2 actionable tips.

Respond with ONLY valid JSON in this exact structure:
{
  "fluencyScore": 8.5,
  "contentScore": 7.5,
  "feedback": {
    "strengths": ["Strength 1", "Strength 2"],
    "improvements": ["Improvement 1", "Improvement 2"],
    "tips": ["Tip 1", "Tip 2"]
  }
}
Do not include markdown blocks like \`\`\`json. Just output the raw JSON object.`;

    const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: systemPrompt,
    });

    const text = response.text;
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(jsonStr);

    const fluencyScore = result.fluencyScore || 7.0;
    const contentScore = result.contentScore || 7.0;
    const overallScore = +((fluencyScore + contentScore) / 2).toFixed(1);

    res.json({
        category,
        topic,
        prompt,
        transcript,
        duration,
        fluencyScore,
        contentScore,
        overallScore,
        feedback: result.feedback || { strengths: [], improvements: [], tips: [] }
    });

  } catch (error) {
    console.error("AI Evaluation Error:", error);
    res.status(500).json({ error: "Failed to evaluate response.", details: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

