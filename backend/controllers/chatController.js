 import Groq from "groq-sdk";

export const chatWithAI = async (
  req,
  res
) => {

  try {

    // CREATE GROQ INSIDE FUNCTION
    const groq = new Groq({
      apiKey:
        process.env.GROQ_API_KEY,
    });

    // DEBUG
    console.log(
      "GROQ KEY:",
      process.env.GROQ_API_KEY
    );

    // USER MESSAGE
    const { message } = req.body;

    console.log(
      "USER:",
      message
    );

    // AI RESPONSE
    const completion =
      await groq.chat.completions.create({

        messages: [

          {
            role: "system",

            content:
              "You are an intelligent AI quiz mentor. Help users with programming, coding, React, JavaScript, Node.js, MongoDB, MERN stack and quizzes.",
          },

          {
            role: "user",

            content: message,
          },
        ],

        model:
          "llama-3.1-8b-instant",
      });

    // AI REPLY
    const reply =
      completion.choices[0]
        .message.content;

    console.log(
      "AI:",
      reply
    );

    // SUCCESS RESPONSE
    res.status(200).json({
      success: true,
      reply,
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