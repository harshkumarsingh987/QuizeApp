 import Groq from "groq-sdk";

export const chatWithAI = async (
  req,
  res
) => {

  try {

    // CREATE GROQ CLIENT
    const groq = new Groq({
      apiKey:
        process.env.GROQ_API_KEY,
    });

    // GET DATA
    const {
      question,
      message,
    } = req.body;

    // PROMPT
    const prompt = `
You are an intelligent AI quiz mentor.

Current Question:
${question || "N/A"}

User Question:
${message}

Explain in simple, short and beginner-friendly way.
`;

    // AI RESPONSE
    const completion =
      await groq.chat.completions.create({

        messages: [

          {
            role: "user",

            content: prompt,
          },
        ],

        model:
          "llama-3.1-8b-instant",
      });

    // FINAL REPLY
    const text =
      completion.choices[0]
        .message.content;

    // SEND RESPONSE
    res.status(200).json({
      success: true,
      reply: text,
    });

  } catch (error) {

    console.log(
      "CHAT ERROR:"
    );

    console.log(
      error.response?.data ||
      error.message ||
      error
    );

    res.status(500).json({
      success: false,

      message:
        "AI chat failed",
    });
  }
};