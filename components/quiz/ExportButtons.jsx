import { useToast } from '@/hooks/useToast'

/**
 * Export action buttons: PDF, Kahoot, Google Forms.
 *
 * @param {Object} props
 * @param {number} props.questionCount
 * @param {string} props.difficulty
 */
export default function ExportButtons({ questions = [], questionCount, difficulty }) {
  const showToast = useToast()

  const handlePDF = () => {
    if (!questions.length) {
      showToast('No questions to export.')
      return
    }
    
    showToast(`📄 Preparing ${questionCount}-question PDF export...`)
    
    // Construct HTML for Print layout
    let html = `
      <html>
        <head>
          <title>Lexis AI - Quiz</title>
          <style>
            body { font-family: system-ui, -apple-system, sans-serif; color: #111; line-height: 1.6; max-w: 800px; margin: 0 auto; padding: 40px; }
            h1 { font-size: 24px; margin-bottom: 5px; color: #1a1a2e; }
            .meta { color: #666; font-size: 14px; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 2px solid #eee; }
            .q-block { margin-bottom: 30px; page-break-inside: avoid; }
            .q-text { font-size: 16px; font-weight: 600; margin-bottom: 15px; }
            .options { display: flex; flex-direction: column; gap: 8px; margin-bottom: 10px; }
            .opt { padding: 8px 12px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; }
            .correct-key { margin-top: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px; font-size: 13px; font-weight: 500; color: #000; }
            @media print {
              body { padding: 20px; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <h1>Lexis AI Quiz</h1>
          <div class="meta">${difficulty} difficulty · ${questionCount} questions </div>
    `;

    questions.forEach((q, i) => {
      html += `
        <div class="q-block">
          <div class="q-text">${i + 1}. ${q.question.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
          <div class="options">
            ${q.options.map(o => `<div class="opt">${o.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>`).join('')}
          </div>
          <div class="correct-key">Answer: ${q.correct}</div>
        </div>
      `;
    });

    html += `
        </body>
      </html>
    `;

    const printWin = window.open('', '', 'height=800,width=800');
    printWin.document.open();
    printWin.document.write(html);
    printWin.document.close();
    
    // Wait for styles to apply before printing
    setTimeout(() => {
      printWin.focus();
      printWin.print();
      // Optional: printWin.close(); 
    }, 500);
  }

  const handleKahoot = () =>
    showToast('🎮 Kahoot export is a Pro feature. Upgrade to unlock!')

  const handleLiveLink = () => {
    if (!questions.length) {
      showToast('No questions to generate a test.')
      return
    }

    try {
      // Strip explanations so students can't inspect the URL and cheat
      const payload = questions.map(q => ({
        question: q.question,
        options:  q.options,
        correct:  q.correct
      }))

      const payloadString = JSON.stringify({
        diff: difficulty,
        count: questionCount,
        qs: payload
      })

      // Generate a unique ID for this quiz session
      const quizId = `quiz_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

      // URL-safe base64 encoding (replaces +, /, = which break query params)
      const bytes = new TextEncoder().encode(payloadString)
      const binStr = Array.from(bytes, b => String.fromCodePoint(b)).join('')
      const encoded = window.btoa(binStr)
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '')
      const url = `${window.location.origin}/live?token=${encoded}&qid=${quizId}`

      navigator.clipboard.writeText(url)
        .then(() => showToast('🔗 Live Test Link Copied! Share it with students.'))
        .catch(() => {
          showToast('Attempted to copy. URL might be too large!')
          console.error(url)
        })
    } catch(err) {
      showToast('Error generating link. Quiz may be too large.')
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3 mt-4">
      <p className="text-xs text-muted font-sans font-medium mr-1">Export:</p>
      <button
        type="button"
        onClick={handlePDF}
        className="flex items-center gap-1.5 text-xs font-medium font-sans text-primary border border-gray-200 hover:border-accent hover:text-accent px-3 py-1.5 rounded-lg transition-all duration-150"
      >
        📄 PDF
      </button>
      <button
        type="button"
        onClick={handleKahoot}
        className="flex items-center gap-1.5 text-xs font-medium font-sans text-primary border border-gray-200 hover:border-accent hover:text-accent px-3 py-1.5 rounded-lg transition-all duration-150"
      >
        🎮 Kahoot <span className="text-accent text-[10px] font-bold ml-1">Pro</span>
      </button>
      <button
        type="button"
        onClick={handleLiveLink}
        className="flex items-center gap-1.5 text-xs font-medium font-sans text-white bg-accent hover:bg-red-700 font-bold px-4 py-1.5 rounded-lg shadow border border-transparent transition-all duration-150"
      >
        🔗 Copy Live Test Link
      </button>
      <span className="text-xs text-muted ml-auto hidden sm:block capitalize">
        {difficulty} difficulty · {questionCount} questions
      </span>
    </div>
  )
}
