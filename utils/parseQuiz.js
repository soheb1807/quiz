/**
 * Safely extracts and parses a JSON array from an AI response string.
 * Handles markdown code fences and extra whitespace.
 * @param {string} responseText - Raw text from the AI response
 * @returns {Array} Parsed quiz questions array
 * @throws {Error} If parsing fails
 */
export function parseQuizResponse(responseText) {
  try {
    let cleaned = responseText.replace(/```json|```/g, '').trim()
    const start = cleaned.indexOf('[')
    const end   = cleaned.lastIndexOf(']')
    if (start === -1 || end === -1) throw new Error('No JSON array found')
    const jsonStr = cleaned.substring(start, end + 1)
    const parsed  = JSON.parse(jsonStr)
    if (!Array.isArray(parsed)) throw new Error('Response is not an array')
    return parsed.map((q, i) => ({
      id:          i,
      question:    q.question    || '',
      options:     q.options     || [],
      correct:     q.correct     || 'A',
      explanation: q.explanation || '',
    }))
  } catch (err) {
    console.error('Failed to parse quiz response:', err)
    throw new Error('Failed to parse AI response. Please try again.')
  }
}
