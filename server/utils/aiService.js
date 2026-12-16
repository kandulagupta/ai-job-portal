const OpenAI = require('openai');
const pdfParse = require('pdf-parse');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * Extracts text from a PDF buffer and analyzes it using OpenAI.
 */
exports.analyzeResume = async (pdfBuffer) => {
  const data = await pdfParse(pdfBuffer);
  const resumeText = data.text.slice(0, 8000); // Keep within token limits

  const prompt = `
    Analyze the following resume text and return ONLY a valid JSON object with these exact keys:
    - "skills": array of technical and soft skills found
    - "atsScore": number from 0 to 100 based on clarity, impact, and structure
    - "summary": 2-sentence professional summary of the candidate
    - "improvements": array of 3 specific, actionable tips to improve the resume

    Resume Text:
    ${resumeText}
  `;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
  });

  return JSON.parse(response.choices[0].message.content);
};

/**
 * Calculates a match score between candidate skills and a job's required skills.
 */
exports.calculateJobMatch = (candidateSkills, jobSkills) => {
  if (!jobSkills.length) return 0;
  const normalizedCandidate = candidateSkills.map(s => s.toLowerCase().trim());
  const matched = jobSkills.filter(skill =>
    normalizedCandidate.includes(skill.toLowerCase().trim())
  );
  return Math.round((matched.length / jobSkills.length) * 100);
};