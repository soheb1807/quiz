// import * as pdfjsLib from 'pdfjs-dist/build/pdf.mjs'
// import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url'
// import * as mammoth from 'mammoth/mammoth.browser.min.js'

// // Setup PDF worker locally to avoid CDN version mismatch or CORS errors
// pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

// /**
//  * Extracts text from an uploaded file based on its type.
//  * @param {File} file
//  * @returns {Promise<string>}
//  */
// export async function extractTextFromFile(file) {
//   const extension = file.name.split('.').pop()?.toLowerCase()
  
//   if (extension === 'pdf' || file.type === 'application/pdf') {
//     return await extractPDF(file)
//   }
  
//   if (
//     extension === 'docx' ||
//     file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
//   ) {
//     return await extractDOCX(file)
//   }
  
//   // Fallback to basic text reading (txt, csv, json, md, etc)
//   return await extractTXT(file)
// }

// // ── Text/Raw Extraction ──────────────────────────────────────────────────
// function extractTXT(file) {
//   return new Promise((resolve, reject) => {
//     const reader = new FileReader()
//     reader.onload = (e) => resolve(e.target.result)
//     reader.onerror = (e) => reject(new Error('Failed to read text file.'))
//     reader.readAsText(file)
//   })
// }

// // ── PDF Extraction ───────────────────────────────────────────────────────
// async function extractPDF(file) {
//   try {
//     const arrayBuffer = await file.arrayBuffer()
//     const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer })
//     const pdf = await loadingTask.promise
    
//     let fullText = ''
//     for (let i = 1; i <= pdf.numPages; i++) {
//       const page = await pdf.getPage(i)
//       const textContent = await page.getTextContent()
//       const pageText = textContent.items.map(item => item.str).join(' ')
//       fullText += pageText + ' \n'
//     }
    
//     if (!fullText.trim()) {
//       throw new Error('This PDF appears to be an image or scanned document without a text layer.')
//     }
    
//     return fullText
//   } catch (error) {
//     throw new Error(error.message || 'Error parsing PDF document.')
//   }
// }

// // ── DOCX Extraction ──────────────────────────────────────────────────────
// async function extractDOCX(file) {
//   try {
//     const arrayBuffer = await file.arrayBuffer()
//     const result = await mammoth.extractRawText({ arrayBuffer })
    
//     if (!result.value.trim()) {
//       throw new Error('This DOCX file appears to be empty.')
//     }
    
//     return result.value
//   } catch (error) {
//     throw new Error('Error parsing Word document. Please ensure it is a valid .docx file.')
//   }
// }


import * as pdfjsLib from 'pdfjs-dist/build/pdf.mjs'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url'
import * as mammoth from 'mammoth/mammoth.browser.min.js'

// Setup PDF worker locally to avoid CDN version mismatch or CORS errors
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

/**
 * Extracts text from an uploaded file based on its type.
 * If the file is an image, it returns a Base64 Data URL for AI Vision processing.
 * @param {File} file
 * @returns {Promise<string>}
 */
export async function extractTextFromFile(file) {
  const extension = file.name.split('.').pop()?.toLowerCase()
  const mimeType = file.type
  
  // 1. Handle Images (Convert to Base64 for the AI to "read")
  if (mimeType.startsWith('image/')) {
    return await extractImage(file)
  }
  
  // 2. Handle PDFs
  if (extension === 'pdf' || mimeType === 'application/pdf') {
    return await extractPDF(file)
  }
  
  // 3. Handle Word Documents
  if (
    extension === 'docx' ||
    mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    return await extractDOCX(file)
  }
  
  // 4. Fallback to basic text reading (txt, csv, json, md, etc)
  return await extractTXT(file)
}

// ── Image Extraction (Base64) ────────────────────────────────────────────
function extractImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    // Returns a string like: "data:image/jpeg;base64,/9j/4AAQSkZJRgABA..."
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = () => reject(new Error('Failed to process image file.'))
    reader.readAsDataURL(file)
  })
}

// ── Text/Raw Extraction ──────────────────────────────────────────────────
function extractTXT(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = () => reject(new Error('Failed to read text file.'))
    reader.readAsText(file)
  })
}

// ── PDF Extraction ───────────────────────────────────────────────────────
async function extractPDF(file) {
  try {
    const arrayBuffer = await file.arrayBuffer()
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer })
    const pdf = await loadingTask.promise
    
    let fullText = ''
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i)
      const textContent = await page.getTextContent()
      const pageText = textContent.items.map(item => item.str).join(' ')
      fullText += pageText + ' \n'
    }
    
    if (!fullText.trim()) {
      throw new Error('This PDF appears to be an image or scanned document without a text layer.')
    }
    
    return fullText
  } catch (error) {
    throw new Error(error.message || 'Error parsing PDF document.')
  }
}

// ── DOCX Extraction ──────────────────────────────────────────────────────
async function extractDOCX(file) {
  try {
    const arrayBuffer = await file.arrayBuffer()
    const result = await mammoth.extractRawText({ arrayBuffer })
    
    if (!result.value.trim()) {
      throw new Error('This DOCX file appears to be empty.')
    }
    
    return result.value
  } catch (error) {
    throw new Error('Error parsing Word document. Please ensure it is a valid .docx file.')
  }
}