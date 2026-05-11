// import { useRef, useState } from 'react'
// import { useLocation } from 'react-router-dom'
// import PageWrapper from '@/components/layout/PageWrapper'
// import Button from '@/components/ui/Button'
// import Spinner from '@/components/ui/Spinner'
// import QuizResults from '@/components/quiz/QuizResults'
// import ExportButtons from '@/components/quiz/ExportButtons'
// import { generateQuiz } from '@/api/localBrain'
// import { useApp } from '@/context/AppContext'
// import { useQuiz } from '@/hooks/useQuiz'
// import { useLoadingMessages } from '@/hooks/useLoadingMessages'
// import { parseQuizResponse } from '@/utils/parseQuiz'
// import { formatDate } from '@/utils/formatDate'
// import { extractTextFromFile } from '@/utils/fileParser'


// // ── Section heading helper ────────────────────────────────────────────────────
// function SectionLabel({ children }) {
//   return (
//     <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-2 font-sans">
//       {children}
//     </label>
//   )
// }

// // ── Page ──────────────────────────────────────────────────────────────────────
// export default function Generate() {
//   const location = useLocation()
//   const { addToHistory, showToast } = useApp()
//   const quiz = useQuiz()
//   const [isLoading, setIsLoading] = useState(false)
//   const loadingMessage = useLoadingMessages(isLoading)

//   const [inputText,     setInputText]     = useState('')
//   const [activeTab,     setActiveTab]     = useState('paste')
//   const [difficulty,    setDifficulty]    = useState('medium')
//   const [questionCount, setQuestionCount] = useState(10)
//   const [isExtracting,  setIsExtracting]  = useState(false)
//   const [uploadedFile,  setUploadedFile]  = useState(null)
//   const [fileContent,   setFileContent]   = useState('')

//   const resultsRef = useRef(null)

//   // Load from history if navigated from /history
//   useState(() => {
//     const state = location.state
//     if (state?.questions) {
//       quiz.setQuestions(state.questions)
//       if (state.difficulty) setDifficulty(state.difficulty)
//     }
//   })

//   // ── File upload ─────────────────────────────────────────────────────────────
//   const handleFileUpload = async (event) => {
//     const file = event.target.files[0]
//     if (!file) return
//     setUploadedFile(file)
//     setIsExtracting(true)
//     setFileContent('')

//     try {
//       const text = await extractTextFromFile(file)
//       setFileContent(text)
//       showToast(`Successfully extracted ${text.length} characters.`)
//     } catch (err) {
//       setFileContent(`[Error parsing ${file.name}]`)
//       showToast(err.message || 'Failed to read file.')
//     } finally {
//       setIsExtracting(false)
//     }
//   }

//   // ── Generate ────────────────────────────────────────────────────────────────
//   const handleGenerate = async () => {
//     const text = activeTab === 'paste' ? inputText : fileContent

//     if (!text || text.length < 30) {
//       showToast('Please paste at least 30 characters of study material.')
//       return
//     }

//     quiz.resetQuiz()
//     setIsLoading(true)

//     try {
//       const data = await generateQuiz({
//         text,
//         count:      questionCount,
//         difficulty,
//         type:       'mcq',
//       })

//       const rawText = data.content[0].text
//       const parsed  = parseQuizResponse(rawText)

//       quiz.setQuestions(parsed)

//       addToHistory({
//         id:         Date.now(),
//         snippet:    text.substring(0, 60),
//         count:      parsed.length,
//         difficulty,
//         date:       formatDate(new Date()),
//         questions:  parsed,
//       })

//       setTimeout(() => {
//         resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
//       }, 100)
//     } catch (err) {
//       const apiError = err.response?.data?.error?.message
//       showToast(apiError || err.message || 'Something went wrong. Please try again.')
//       console.error('Generate quiz error:', err)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // ── Tab button helper ───────────────────────────────────────────────────────
//   const TabBtn = ({ id, label }) => (
//     <button
//       type="button"
//       id={`tab-${id}`}
//       onClick={() => setActiveTab(id)}
//       className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-150 ${
//         activeTab === id
//           ? 'bg-primary text-white shadow-sm'
//           : 'text-muted hover:text-primary'
//       }`}
//     >
//       {label}
//     </button>
//   )

//   return (
//     <PageWrapper className="max-w-5xl mx-auto px-6 py-14">

//       {/* Page header */}
//       <div className="mb-10">
//         <h1 className="font-syne font-extrabold text-primary text-4xl mb-2">
//           Generate Your Quiz
//         </h1>
//         <p className="text-muted text-base">
//           Paste your notes or upload a file, configure options, and generate
//           smart MCQs in seconds.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* ── Left: Input Panel ─────────────────────────────────────────────── */}
//         <div className="lg:col-span-2">
//           <div className="bg-white rounded-2xl p-6 card-shadow">

//             {/* Tab switcher */}
//             <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-5">
//               <TabBtn id="paste"  label="📝 Paste Text" />
//               <TabBtn id="upload" label="📁 Upload File" />
//             </div>

//             {/* Paste tab */}
//             {activeTab === 'paste' && (
//               <textarea
//                 id="study-notes-input"
//                 value={inputText}
//                 onChange={(e) => setInputText(e.target.value)}
//                 rows={12}
//                 placeholder="Paste your study notes, textbook excerpts, or any learning material here..."
//                 className="w-full resize-none rounded-xl border border-gray-200 bg-bg/50 px-4 py-3 text-sm font-sans text-primary placeholder:text-muted/60 focus:outline-none focus:border-accent2 focus:ring-2 focus:ring-accent2/10 transition-all duration-150"
//               />
//             )}

//             {/* Upload tab */}
//             {activeTab === 'upload' && (
//               <div>
//                 <label
//                   className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-accent hover:bg-red-50/30 transition-all duration-150"
//                 >
//                   <span className="text-3xl mb-3">
//                     {uploadedFile ? '✅' : '📁'}
//                   </span>
//                   <h3 className="text-sm font-semibold text-primary mb-1">
//                   Upload learning material
//                 </h3>
//                 <p className="text-xs text-muted mb-4 max-w-xs">
//                   We support .txt, .pdf, and .docx formats up to 5MB.
//                 </p>
//                 <div className="relative">
//                   <input
//                     type="file"
//                     accept=".txt,.pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
//                     className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
//                     onChange={handleFileUpload}
//                   />
//                   <Button variant="outline" className="pointer-events-none">
//                     {isExtracting ? 'Extracting Text...' : 'Select File'}
//                   </Button>
//                 </div>
//                 </label>
//               </div>
//             )}

//             {/* Character count */}
//             {activeTab === 'paste' && (
//               <p className="text-xs text-muted mt-2 text-right">
//                 {inputText.length.toLocaleString()} characters
//                 {inputText.length > 3000 && (
//                   <span className="text-amber-500 ml-2">
//                     (first 3000 chars used)
//                   </span>
//                 )}
//               </p>
//             )}
//           </div>
//         </div>

//         {/* ── Right: Config Panel ───────────────────────────────────────────── */}
//         <div className="flex flex-col gap-5">


//           {/* Question count */}
//           <div className="bg-white rounded-2xl p-5 card-shadow">
//             <SectionLabel>Number of Questions</SectionLabel>
//             <input
//               id="question-count-input"
//               type="number"
//               min={1}
//               max={50}
//               value={questionCount}
//               onChange={(e) => {
//                 const val = Math.min(50, Math.max(1, Number(e.target.value) || 1))
//                 setQuestionCount(val)
//               }}
//               className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-sans text-primary focus:outline-none focus:border-accent2 focus:ring-2 focus:ring-accent2/10 transition-all"
//             />
//             <p className="text-xs text-muted mt-1.5">Enter any number from 1 to 50</p>
//           </div>

//           {/* Generate button */}
//           <Button
//             id="generate-btn"
//             onClick={handleGenerate}
//             disabled={isLoading}
//             variant="accent"
//             size="lg"
//             className="w-full"
//           >
//             {isLoading ? (
//               <>
//                 <Spinner size="sm" />
//                 <span className="truncate max-w-[180px]">{loadingMessage}</span>
//               </>
//             ) : (
//               '✨ Generate Quiz'
//             )}
//           </Button>
//         </div>
//       </div>

//       {/* ── Results ─────────────────────────────────────────────────────────── */}
//       {quiz.questions.length > 0 && (
//         <div ref={resultsRef} className="mt-14">
//           {/* Results header */}
//           <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
//             <div>
//               <h2 className="font-syne font-bold text-primary text-2xl">
//                 Your Quiz
//               </h2>
//               <p className="text-muted text-sm">
//                 {quiz.questions.length} questions · {difficulty} difficulty
//               </p>
//             </div>
//             <Button
//               onClick={quiz.resetQuiz}
//               variant="secondary"
//               size="sm"
//             >
//               🔄 New Quiz
//             </Button>
//           </div>

//           <ExportButtons
//             questions={quiz.questions}
//             questionCount={quiz.questions.length}
//             difficulty={difficulty}
//           />

//           <div className="mt-6">
//             <QuizResults
//               questions={quiz.questions}
//               answered={quiz.answered}
//               scores={quiz.scores}
//               progressPercent={quiz.progressPercent}
//               correctCount={quiz.correctCount}
//               checkedCount={quiz.checkedCount}
//               onSelect={quiz.selectOption}
//               onCheck={quiz.checkAnswer}
//             />
//           </div>
//         </div>
//       )}
//     </PageWrapper>
//   )
// }

import { useRef, useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import Button from '@/components/ui/Button'
import Spinner from '@/components/ui/Spinner'
import QuizResults from '@/components/quiz/QuizResults'
import ExportButtons from '@/components/quiz/ExportButtons'
import { generateQuiz } from '@/api/localBrain'
import { useApp } from '@/context/AppContext'
import { useQuiz } from '@/hooks/useQuiz'
import { useLoadingMessages } from '@/hooks/useLoadingMessages'
import { parseQuizResponse } from '@/utils/parseQuiz'
import { formatDate } from '@/utils/formatDate'
import { extractTextFromFile } from '@/utils/fileParser'

// ── Section heading helper ────────────────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-2 font-sans">
      {children}
    </label>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Generate() {
  const location = useLocation()
  const { addToHistory, showToast } = useApp()
  const quiz = useQuiz()
  const [isLoading, setIsLoading] = useState(false)
  const loadingMessage = useLoadingMessages(isLoading)

  const [inputText,     setInputText]     = useState('')
  const [activeTab,     setActiveTab]     = useState('paste')
  const [difficulty,    setDifficulty]    = useState('medium')
  const [questionCount, setQuestionCount] = useState(10)
  const [isExtracting,  setIsExtracting]  = useState(false)
  const [uploadedFile,  setUploadedFile]  = useState(null)
  const [fileContent,   setFileContent]   = useState('')

  const resultsRef = useRef(null)

  // Load from history if navigated from /history
  useEffect(() => {
    const state = location.state
    if (state?.questions) {
      quiz.setQuestions(state.questions)
      if (state.difficulty) setDifficulty(state.difficulty)
    }
  }, [location.state, quiz])

  // ── File upload ─────────────────────────────────────────────────────────────
  const handleFileUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return
    setUploadedFile(file)
    setIsExtracting(true)
    setFileContent('')

    try {
      // Check if the uploaded file is an image
      if (file.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onloadend = () => {
          // This sets fileContent to a Base64 string (e.g., "data:image/jpeg;base64,...")
          setFileContent(reader.result) 
          showToast(`Image ready for AI analysis!`)
          setIsExtracting(false)
        }
        reader.onerror = () => {
          throw new Error('Failed to read image file')
        }
        reader.readAsDataURL(file)
      } else {
        // Normal text extraction for PDF/DOCX/TXT
        const text = await extractTextFromFile(file)
        setFileContent(text)
        showToast(`Successfully extracted ${text.length} characters.`)
        setIsExtracting(false)
      }
    } catch (err) {
      setFileContent(`[Error parsing ${file.name}]`)
      showToast(err.message || 'Failed to read file.')
      setIsExtracting(false)
    }
  }

  // ── Generate ────────────────────────────────────────────────────────────────
  const handleGenerate = async () => {
    const text = activeTab === 'paste' ? inputText : fileContent

    if (!text || text.length < 30) {
      showToast('Please provide enough study material (or a valid image).')
      return
    }

    quiz.resetQuiz()
    setIsLoading(true)

    try {
      // NOTE: If the user uploaded an image, `text` here will be a Base64 string.
      // Your generateQuiz API will need to handle this string as an image input.
      const data = await generateQuiz({
        text,
        count:      questionCount,
        difficulty,
        type:       'mcq',
      })

      const rawText = data.content[0].text
      const parsed  = parseQuizResponse(rawText)

      quiz.setQuestions(parsed)

      // Only save text snippet to history, not the massive base64 image string
      const isBase64 = text.startsWith('data:image');
      const historySnippet = isBase64 ? '[Image Upload]' : text.substring(0, 60);

      addToHistory({
        id:         Date.now(),
        snippet:    historySnippet,
        count:      parsed.length,
        difficulty,
        date:       formatDate(new Date()),
        questions:  parsed,
      })

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    } catch (err) {
      const apiError = err.response?.data?.error?.message
      showToast(apiError || err.message || 'Something went wrong. Please try again.')
      console.error('Generate quiz error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  // ── Tab button helper ───────────────────────────────────────────────────────
  const TabBtn = ({ id, label }) => (
    <button
      type="button"
      id={`tab-${id}`}
      onClick={() => setActiveTab(id)}
      className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-150 ${
        activeTab === id
          ? 'bg-primary text-white shadow-sm'
          : 'text-muted hover:text-primary'
      }`}
    >
      {label}
    </button>
  )

  return (
    <PageWrapper className="max-w-5xl mx-auto px-6 py-14">

      {/* Page header */}
      <div className="mb-10">
        <h1 className="font-syne font-extrabold text-primary text-4xl mb-2">
          Generate Your Quiz
        </h1>
        <p className="text-muted text-base">
          Paste your notes or upload a file/image, configure options, and generate
          smart MCQs in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ── Left: Input Panel ─────────────────────────────────────────────── */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-6 card-shadow">

            {/* Tab switcher */}
            <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-5">
              <TabBtn id="paste"  label="📝 Paste Text" />
              <TabBtn id="upload" label="📁 Upload File or Image" />
            </div>

            {/* Paste tab */}
            {activeTab === 'paste' && (
              <textarea
                id="study-notes-input"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={12}
                placeholder="Paste your study notes, textbook excerpts, or any learning material here..."
                className="w-full resize-none rounded-xl border border-gray-200 bg-bg/50 px-4 py-3 text-sm font-sans text-primary placeholder:text-muted/60 focus:outline-none focus:border-accent2 focus:ring-2 focus:ring-accent2/10 transition-all duration-150"
              />
            )}

            {/* Upload tab */}
            {activeTab === 'upload' && (
              <div>
                <label
                  className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-accent hover:bg-red-50/30 transition-all duration-150"
                >
                  <span className="text-3xl mb-3">
                    {uploadedFile ? '✅' : '📁'}
                  </span>
                  <h3 className="text-sm font-semibold text-primary mb-1">
                  Upload learning material
                </h3>
                <p className="text-xs text-muted mb-4 max-w-xs text-center">
                  We support .txt, .pdf, .docx, and images (.jpg, .png) up to 5MB.
                </p>
                <div className="relative">
                  <input
                    type="file"
                    accept=".txt,.pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/jpeg,image/png,image/webp"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleFileUpload}
                  />
                  <Button variant="outline" className="pointer-events-none">
                    {isExtracting ? 'Processing File...' : 'Select File'}
                  </Button>
                </div>
                </label>
              </div>
            )}

            {/* Character count */}
            {activeTab === 'paste' && (
              <p className="text-xs text-muted mt-2 text-right">
                {inputText.length.toLocaleString()} characters
                {inputText.length > 3000 && (
                  <span className="text-amber-500 ml-2">
                    (first 3000 chars used)
                  </span>
                )}
              </p>
            )}
          </div>
        </div>

        {/* ── Right: Config Panel ───────────────────────────────────────────── */}
        <div className="flex flex-col gap-5">

          {/* Question count */}
          <div className="bg-white rounded-2xl p-5 card-shadow">
            <SectionLabel>Number of Questions</SectionLabel>
            <input
              id="question-count-input"
              type="number"
              min={1}
              max={50}
              value={questionCount}
              onChange={(e) => {
                const val = Math.min(50, Math.max(1, Number(e.target.value) || 1))
                setQuestionCount(val)
              }}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-sans text-primary focus:outline-none focus:border-accent2 focus:ring-2 focus:ring-accent2/10 transition-all"
            />
            <p className="text-xs text-muted mt-1.5">Enter any number from 1 to 50</p>
          </div>

          {/* Generate button */}
          <Button
            id="generate-btn"
            onClick={handleGenerate}
            disabled={isLoading}
            variant="accent"
            size="lg"
            className="w-full"
          >
            {isLoading ? (
              <>
                <Spinner size="sm" />
                <span className="truncate max-w-[180px]">{loadingMessage}</span>
              </>
            ) : (
              '✨ Generate Quiz'
            )}
          </Button>
        </div>
      </div>

      {/* ── Results ─────────────────────────────────────────────────────────── */}
      {quiz.questions.length > 0 && (
        <div ref={resultsRef} className="mt-14">
          {/* Results header */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <div>
              <h2 className="font-syne font-bold text-primary text-2xl">
                Your Quiz
              </h2>
              <p className="text-muted text-sm">
                {quiz.questions.length} questions · {difficulty} difficulty
              </p>
            </div>
            <Button
              onClick={quiz.resetQuiz}
              variant="secondary"
              size="sm"
            >
              🔄 New Quiz
            </Button>
          </div>

          <ExportButtons
            questions={quiz.questions}
            questionCount={quiz.questions.length}
            difficulty={difficulty}
          />

          <div className="mt-6">
            <QuizResults
              questions={quiz.questions}
              answered={quiz.answered}
              scores={quiz.scores}
              progressPercent={quiz.progressPercent}
              correctCount={quiz.correctCount}
              checkedCount={quiz.checkedCount}
              onSelect={quiz.selectOption}
              onCheck={quiz.checkAnswer}
            />
          </div>
        </div>
      )}
    </PageWrapper>
  )
}