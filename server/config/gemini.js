const Groq           = require("groq-sdk");
const { parseJSON }  = require("../utils/parseJSON");

let _groq = null;
const getGroq = () => {
  if (!_groq) _groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  return _groq;
};

const callGemini = async (prompt, agentName = "Agent") => {
  const response = await getGroq().chat.completions.create({
    model:       "llama-3.3-70b-versatile",
    temperature: 0.9,
    max_tokens:  8192,
    messages:    [{ role: "user", content: prompt }],
  });

  const raw = response.choices[0]?.message?.content || "";
  return parseJSON(raw, agentName);
};

module.exports = { callGemini };
