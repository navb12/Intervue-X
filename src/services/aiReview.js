/**
 * AI Review Service
 * 
 * Connects to the local Express backend (http://localhost:3001/api/review)
 * which securely holds the Gemini API key and processes the transcript.
 */

export async function reviewResponse({ category, topic, prompt, transcript, duration = "02:00" }) {
  try {
    const response = await fetch('http://localhost:3001/api/review', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ category, topic, prompt, transcript, duration }),
    });
    
    if (!response.ok) {
        throw new Error('Failed to get review from server');
    }

    return await response.json();
  } catch (error) {
    console.error("AI Review error:", error);
    // Fallback if server is down or error occurs
    return {
      category, topic, prompt, transcript, duration,
      fluencyScore: 5.0, contentScore: 5.0, overallScore: 5.0,
      feedback: {
        strengths: ["Attempted to provide an answer."],
        improvements: ["Could not connect to the AI review server. Please make sure the backend is running."],
        tips: ["Check your terminal and run `node server.js` inside the `server` folder."]
      }
    };
  }
}
