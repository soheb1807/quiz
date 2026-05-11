// import { STOP_WORDS } from '../utils/stopwords'

// // Utility: Clean and sanitize words
// const cleanWord = (w) => w.replace(/[^a-zA-Z]/g, '').toLowerCase()

// /**
//  * NLP Engine: Extract and rank keywords from the full text corpus.
//  */
// function extractKeywords(sentences) {
//   const wordFreq = {}
//   sentences.forEach(sentence => {
//     sentence.split(/\s+/).forEach(rawWord => {
//       const cWord = cleanWord(rawWord)
//       if (cWord.length > 3 && !STOP_WORDS.has(cWord)) {
//         wordFreq[cWord] = (wordFreq[cWord] || 0) + 1
//         if (/[A-Z]/.test(rawWord[0])) wordFreq[cWord] += 2
//       }
//     })
//   })
//   return Object.entries(wordFreq)
//     .sort((a, b) => b[1] - a[1])
//     .map(([word]) => word)
// }

// /**
//  * Get all usable keywords from a sentence, sorted by global importance.
//  */
// function getKeywordsFromSentence(sentence, globalKeywords, excludeSet) {
//   const found = []
//   for (const rawWord of sentence.split(/\s+/)) {
//     const cWord = cleanWord(rawWord)
//     const keyword = rawWord.replace(/[^a-zA-Z0-9-]/g, '')
//     if (cWord.length > 3 && keyword.length > 2 && !STOP_WORDS.has(cWord) && !excludeSet.has(cWord)) {
//       found.push({ keyword, cleaned: cWord })
//     }
//   }
//   found.sort((a, b) => {
//     const ai = globalKeywords.indexOf(a.cleaned)
//     const bi = globalKeywords.indexOf(b.cleaned)
//     return (ai === -1 ? 9999 : ai) - (bi === -1 ? 9999 : bi)
//   })
//   return found
// }

// /**
//  * Build a single fill-in-the-blank MCQ.
//  * Returns null if the question text would be a duplicate or if blanking failed.
//  */
// function buildMCQ(rawSentence, keyword, globalKeywords, letters, usedQuestions) {
//   // Escape special regex chars in keyword
//   const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
//   const regex = new RegExp(`\\b${escaped}\\b`, 'i')
//   const questionText = rawSentence.replace(regex, '_________')

//   // Skip if replacement didn't work or question already exists
//   if (questionText === rawSentence) return null
//   if (usedQuestions.has(questionText)) return null

//   // Build 3 distractors from other global keywords
//   const distractors = new Set()
//   const shuffledGlobals = [...globalKeywords].sort(() => 0.5 - Math.random())
//   for (const k of shuffledGlobals) {
//     if (k.toLowerCase() !== keyword.toLowerCase() && k.length > 3) {
//       distractors.add(k.charAt(0).toUpperCase() + k.slice(1))
//     }
//     if (distractors.size >= 3) break
//   }

//   // Generic fallback distractors
//   const generics = [
//     'Concept', 'Variable', 'Theory', 'Element', 'Factor',
//     'System', 'Entity', 'Process', 'Model', 'Function',
//     'Structure', 'Mechanism', 'Principle', 'Component', 'Method',
//     'Pattern', 'Framework', 'Instance', 'Property', 'Attribute'
//   ].sort(() => 0.5 - Math.random())

//   while (distractors.size < 3) {
//     const d = generics.pop()
//     if (d && !distractors.has(d)) distractors.add(d)
//   }

//   // Combine and shuffle all 4 options ONCE
//   const optionsArray = [...Array.from(distractors), keyword].sort(() => 0.5 - Math.random())
//   const correctIdx = optionsArray.indexOf(keyword)
//   const finalOptions = optionsArray.map((opt, idx) => `${letters[idx]}) ${opt}`)

//   usedQuestions.add(questionText)

//   return {
//     question: questionText,
//     options: finalOptions,
//     correct: letters[correctIdx],
//     explanation: `Context: "${rawSentence}"`
//   }
// }

// /**
//  * Core Algorithm: Generate MCQs locally from raw text.
//  * Uses a 3-pass system with strict deduplication to always target the requested count.
//  */
// export async function generateQuiz({ text, count, type }) {
//   // Simulate processing delay for UX
//   await new Promise(resolve => setTimeout(resolve, 1500))

//   // ── Sentence Extraction ──────────────────────────────────────────────────
//   let validSentences = text
//     .split(/(?<=[.!?])\s+/)
//     .filter(s => s.length >= 30 && s.length <= 400 && s.split(' ').length >= 5)

//   if (validSentences.length < 3 && text.split('\n').length > 1) {
//     validSentences = text.split('\n').map(s => s.trim()).filter(s => s.length >= 20)
//   }

//   if (validSentences.length < 3) {
//     validSentences = text
//       .split(/[\n.!?]+/)
//       .map(s => s.trim())
//       .filter(s => s.length >= 20 && s.split(' ').length >= 4)
//   }

//   if (validSentences.length === 0) {
//     throw new Error('Not enough parseable information found. Please paste detailed text with full sentences.')
//   }

//   const globalKeywords = extractKeywords(validSentences)
//   if (globalKeywords.length < 4) {
//     throw new Error('Not enough keywords found. Please paste richer, more descriptive text.')
//   }

//   const letters = ['A', 'B', 'C', 'D']
//   const generatedQuestions = []
//   const usedKeywords = new Set()   // No keyword concept repeated
//   const usedQuestions = new Set()  // No question text repeated

//   const shuffled = [...validSentences].sort(() => 0.5 - Math.random())

//   // ── PASS 1: Best keyword per sentence ────────────────────────────────────
//   for (const sentence of shuffled) {
//     if (generatedQuestions.length >= count) break
//     const candidates = getKeywordsFromSentence(sentence.trim(), globalKeywords, usedKeywords)
//     if (!candidates.length) continue

//     const { keyword, cleaned } = candidates[0]
//     usedKeywords.add(cleaned)
//     const q = buildMCQ(sentence.trim(), keyword, globalKeywords, letters, usedQuestions)
//     if (q) generatedQuestions.push(q)
//   }

//   // ── PASS 2: Secondary/tertiary keywords per sentence ──────────────────────
//   if (generatedQuestions.length < count) {
//     for (const sentence of shuffled) {
//       if (generatedQuestions.length >= count) break
//       const candidates = getKeywordsFromSentence(sentence.trim(), globalKeywords, usedKeywords)

//       for (const { keyword, cleaned } of candidates) {
//         if (generatedQuestions.length >= count) break
//         if (usedKeywords.has(cleaned)) continue
//         usedKeywords.add(cleaned)
//         const q = buildMCQ(sentence.trim(), keyword, globalKeywords, letters, usedQuestions)
//         if (q) generatedQuestions.push(q)
//       }
//     }
//   }

//   // ── PASS 3: Context-style questions with remaining keywords ───────────────
//   if (generatedQuestions.length < count) {
//     const remainingKws = globalKeywords.filter(k => k.length > 3 && !usedKeywords.has(k))
//     const sentencePool = [...shuffled, ...shuffled]
//     let si = 0

//     for (const kw of remainingKws) {
//       if (generatedQuestions.length >= count) break
//       if (si >= sentencePool.length) break

//       const sentence = sentencePool[si++].trim()
//       usedKeywords.add(kw)

//       const keyword = kw.charAt(0).toUpperCase() + kw.slice(1)

//       // Build options with a SINGLE sort (fixes the split-sort bug)
//       const distractorPool = globalKeywords
//         .filter(k => k !== kw && k.length > 3)
//         .sort(() => 0.5 - Math.random())
//         .slice(0, 3)
//         .map(k => k.charAt(0).toUpperCase() + k.slice(1))

//       const optionsArray = [keyword, ...distractorPool].sort(() => 0.5 - Math.random())
//       const correctIdx = optionsArray.indexOf(keyword)
//       const finalOptions = optionsArray.map((o, i) => `${letters[i]}) ${o}`)

//       const questionText = `In the context of the material, which term best fits: "${sentence.substring(0, 90).trim()}..."?`

//       if (usedQuestions.has(questionText)) continue
//       usedQuestions.add(questionText)

//       generatedQuestions.push({
//         question: questionText,
//         options: finalOptions,
//         correct: letters[correctIdx],
//         explanation: `Context: "${sentence}"`
//       })
//     }
//   }

//   if (generatedQuestions.length === 0) {
//     throw new Error('Could not generate questions. Please provide more detailed text.')
//   }

//   return {
//     content: [{ text: JSON.stringify(generatedQuestions) }]
//   }
// }
  

import { GoogleGenerativeAI } from "@google/generative-ai";

// ⚠️ API key exposed (OK for testing only)
const genAI = new GoogleGenerativeAI("YOUR_GEMINI_API_KEY");

export async function generateQuiz({ text, count, type }) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash"
    });

    const prompt = `
Create exactly ${count} multiple choice questions from the text below.

Return ONLY JSON array:
[
 {
  "question": "",
  "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
  "correct": "A",
  "explanation": ""
 }
]

Text:
${text}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let aiText = response.text();

    console.log("AI RAW:", aiText);

    // Clean markdown if exists
    aiText = aiText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // Extract JSON safely
    const jsonMatch = aiText.match(/\[[\s\S]*\]/);

    if (!jsonMatch) {
      throw new Error("Invalid AI response format");
    }

    const quizData = JSON.parse(jsonMatch[0]);

    return {
      content: [{ text: JSON.stringify(quizData) }]
    };

  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Failed to generate quiz");
  }
}