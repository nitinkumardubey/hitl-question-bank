import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload limit for PDF base64 uploads
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Initialize Gemini Client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY environment variable is not configured yet.');
  }
  return new GoogleGenAI({
    apiKey: apiKey || 'dummy-key',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Helper function to safely parse and repair potentially truncated or unescaped JSON from Gemini
function parseGeminiResponseJSON(rawText: string): any {
  if (!rawText) return {};

  let text = rawText.trim();
  // Strip markdown code block markers if present
  text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/, '');

  // 1. Direct parse attempt
  try {
    return JSON.parse(text);
  } catch (e1) {
    console.warn("Standard JSON parse failed. Attempting robust JSON repair...", e1);
  }

  // 2. Fix unescaped control characters inside string literals
  try {
    const cleaned = text.replace(/[\u0000-\u001F]+/g, (match) => {
      if (match === '\n') return '\\n';
      if (match === '\r') return '\\r';
      if (match === '\t') return '\\t';
      return '';
    });
    return JSON.parse(cleaned);
  } catch (e2) {
    console.warn("Sanitized JSON parse failed. Attempting truncated JSON recovery...", e2);
  }

  // 3. Handle truncated JSON by finding last valid closing brace in questions array
  try {
    const lastQuestionEnd = text.lastIndexOf('}');
    if (lastQuestionEnd !== -1) {
      let snippet = text.substring(0, lastQuestionEnd + 1);
      
      // Ensure closing brackets for questions array and main object
      if (!snippet.includes('"questions"')) {
        snippet = '{"questions": [' + snippet + ']}';
      } else {
        if (!snippet.endsWith(']}')) {
          if (!snippet.endsWith(']')) {
            snippet += ']';
          }
          if (!snippet.endsWith('}')) {
            snippet += '}';
          }
        }
      }
      return JSON.parse(snippet);
    }
  } catch (e3) {
    console.warn("Bracket repair failed. Attempting regex object extraction fallback...", e3);
  }

  // 4. Regex fallback: Extract individual question JSON blocks `{ "qNo": ... }`
  try {
    const questions: any[] = [];
    const questionBlockRegex = /\{\s*"qNo"[\s\S]*?\}/g;
    let match;
    while ((match = questionBlockRegex.exec(text)) !== null) {
      try {
        const item = JSON.parse(match[0]);
        questions.push(item);
      } catch (_) {
        // Skip malformed individual block
      }
    }

    if (questions.length > 0) {
      console.log(`Successfully recovered ${questions.length} question(s) via regex parser!`);
      return {
        totalQuestionsDetected: questions.length,
        questions: questions,
      };
    }
  } catch (e4) {
    console.error("All JSON parsing recovery mechanisms failed.", e4);
  }

  return {};
}

// ==================== API ROUTES ==================== //

// Healthcheck API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Extract Questions from PDF using Gemini Multimodal
app.post('/api/extract-pdf', async (req, res) => {
  try {
    const { pdfBase64, examName = 'Competitive Exam', year = '2024', shiftSet = 'Shift 1' } = req.body;

    if (!pdfBase64) {
      return res.status(400).json({ error: 'Missing pdfBase64 string in request body' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is not set. Please configure it in your Secrets setting.',
      });
    }

    const ai = getGeminiClient();

    // Clean up base64 header if present
    const cleanBase64 = pdfBase64.replace(/^data:application\/pdf;base64,/, '');

    const pdfPart = {
      inlineData: {
        mimeType: 'application/pdf',
        data: cleanBase64,
      },
    };

    const promptText = `
You are an elite Competitive Exam Analyst, Multimodal PDF Extraction Specialist, and English-Hindi Bilingual Content Architect.
Your sole objective is to convert this uploaded solved question-paper PDF into an exhaustive, 100% complete, highly accurate, topic-wise, bilingual question bank.

CRITICAL ZERO-OMISSION RULES:
1. DO NOT MISS A SINGLE QUESTION. Detect all questions present in the PDF (Q1, Q2, Q3, ... QN).
2. Never summarize, skip questions, or truncate options.
3. Preserve mathematical integrity: do not alter values, expressions, exponents, or equations.
4. If a question contains an image, figure, geometry diagram, graph, pattern matrix, or chart:
   a. Transcribe all text, numbers, labels, and axes from the diagram.
   b. Set "hasImage": true and generate "imageTag": "[Image/Figure from Source PDF — See Question QXX in original document]"
   c. Describe the visual step-by-step logic in "imageDescription" (e.g., rotation angle, mirror reflection, shaded fraction, line count, geometry angle).
   d. CRITICAL FOR VISUAL DIAGRAMS: If the figure is a geometry shape, pattern matrix, chart, graph, or Venn diagram, generate a clean, self-contained SVG string in "svgContent" (e.g. '<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">...</svg>') representing the exact visual diagram with stroke, fill, labels, and geometry lines so it can be rendered natively in the UI.
5. Classify every question into strictly ONE of these four sections in order:
   - "General Intelligence & Reasoning" (सामान्य बुद्धि एवं तर्कशक्ति)
   - "General Awareness" (सामान्य जागरूकता)
   - "Quantitative Aptitude" (संख्यात्मक अभियोग्यता)
   - "English Comprehension" (अंग्रेजी भाषा / समझ)
6. Within each section, assign standard topic names (e.g., Analogy, Series, Percentage, Geometry, Indian Constitution, Vocabulary, Reading Comprehension, Coding-Decoding, etc.).
7. Every question MUST be fully bilingual in both English and Hindi. If missing in source, produce a 100% accurate, natural translation.
8. Solutions must be step-by-step:
   - Quantitative Aptitude: Step 1: Given values -> Step 2: Formula -> Step 3: Substitution -> Step 4: Step-by-step simplification -> Step 5: Final Answer.
   - Reasoning: Pattern/logic identification.
   - General Awareness/English: Factual & grammatical explanation.
9. Verify answer keys: If the source paper marks an option that is mathematically or logically incorrect, set "hasDiscrepancy": true and provide "discrepancyAlert": "[DISCREPANCY ALERT: Source paper marks (X), but correct mathematical/logical answer is (Y). Reason: <Explanation>]".

Return a JSON object containing metadata and the list of extracted questions.
`;

    // Using gemini-3.6-flash with optimized speed settings for structured multimodal analysis
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: [pdfPart, { text: promptText }],
      config: {
        temperature: 0.1,
        thinkingConfig: { thinkingBudget: 0 },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            examName: { type: Type.STRING },
            year: { type: Type.STRING },
            shiftSet: { type: Type.STRING },
            totalQuestionsDetected: { type: Type.INTEGER },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  qNo: { type: Type.INTEGER },
                  section: { type: Type.STRING },
                  sectionHindi: { type: Type.STRING },
                  topic: { type: Type.STRING },
                  topicHindi: { type: Type.STRING },
                  hasImage: { type: Type.BOOLEAN },
                  imageUrl: { type: Type.STRING },
                  svgContent: { type: Type.STRING },
                  imageDescription: { type: Type.STRING },
                  imageTag: { type: Type.STRING },
                  questionEng: { type: Type.STRING },
                  questionHin: { type: Type.STRING },
                  optionsEng: {
                    type: Type.OBJECT,
                    properties: {
                      a: { type: Type.STRING },
                      b: { type: Type.STRING },
                      c: { type: Type.STRING },
                      d: { type: Type.STRING },
                    },
                    required: ['a', 'b', 'c', 'd'],
                  },
                  optionsHin: {
                    type: Type.OBJECT,
                    properties: {
                      a: { type: Type.STRING },
                      b: { type: Type.STRING },
                      c: { type: Type.STRING },
                      d: { type: Type.STRING },
                    },
                    required: ['a', 'b', 'c', 'd'],
                  },
                  solutionEng: { type: Type.STRING },
                  solutionHin: { type: Type.STRING },
                  correctOption: { type: Type.STRING },
                  correctOptionValueEng: { type: Type.STRING },
                  correctOptionValueHin: { type: Type.STRING },
                  hasDiscrepancy: { type: Type.BOOLEAN },
                  discrepancyAlert: { type: Type.STRING },
                },
                required: [
                  'qNo',
                  'section',
                  'topic',
                  'hasImage',
                  'questionEng',
                  'questionHin',
                  'optionsEng',
                  'optionsHin',
                  'solutionEng',
                  'solutionHin',
                  'correctOption',
                  'correctOptionValueEng',
                  'correctOptionValueHin',
                ],
              },
            },
          },
          required: ['totalQuestionsDetected', 'questions'],
        },
      },
    });

    const parsedData = parseGeminiResponseJSON(response.text || '{}');

    // Build normalized paper payload
    let processedQuestions = (parsedData.questions || []).map((q: any, idx: number) => {
      const qNum = q.qNo || idx + 1;
      return {
        id: `extracted-q-${Date.now()}-${idx}`,
        qNo: qNum,
        section: q.section || 'General Intelligence & Reasoning',
        sectionHindi: q.sectionHindi || 'सामान्य बुद्धि एवं तर्कशक्ति',
        topic: q.topic || 'General',
        topicHindi: q.topicHindi || 'सामान्य',
        hasImage: Boolean(q.hasImage),
        imageUrl: q.imageUrl || '',
        svgContent: q.svgContent || '',
        imageDescription: q.imageDescription || '',
        imageTag: q.imageTag || (q.hasImage ? `[Image/Figure from Source PDF — See Question Q${qNum < 10 ? '0' + qNum : qNum} in original document]` : ''),
        questionEng: q.questionEng || '',
        questionHin: q.questionHin || '',
        optionsEng: {
          a: q.optionsEng?.a || '',
          b: q.optionsEng?.b || '',
          c: q.optionsEng?.c || '',
          d: q.optionsEng?.d || '',
        },
        optionsHin: {
          a: q.optionsHin?.a || '',
          b: q.optionsHin?.b || '',
          c: q.optionsHin?.c || '',
          d: q.optionsHin?.d || '',
        },
        solutionEng: q.solutionEng || '',
        solutionHin: q.solutionHin || '',
        correctOption: (q.correctOption || 'a').toLowerCase().trim(),
        correctOptionValueEng: q.correctOptionValueEng || '',
        correctOptionValueHin: q.correctOptionValueHin || '',
        hasDiscrepancy: Boolean(q.hasDiscrepancy),
        discrepancyAlert: q.discrepancyAlert || '',
        isApproved: false,
      };
    });

    const paperMetadata = {
      id: `paper-${Date.now()}`,
      fileName: req.body.fileName || 'Uploaded_Question_Paper.pdf',
      examName: parsedData.examName || examName,
      year: parsedData.year || year,
      shiftSet: parsedData.shiftSet || shiftSet,
      totalQuestionsDetected: parsedData.totalQuestionsDetected || processedQuestions.length,
      extractedCount: processedQuestions.length,
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'Draft',
      questions: processedQuestions,
    };

    return res.json({ success: true, paper: paperMetadata });
  } catch (err: any) {
    console.error('Error extracting PDF with Gemini:', err);
    return res.status(500).json({
      error: 'Failed to process PDF file. ' + (err.message || String(err)),
    });
  }
});

// Google Docs / Workspace Export Route
app.post('/api/export-gdoc', async (req, res) => {
  try {
    const { docTitle, folderName, paper, accessToken } = req.body;

    if (!paper || !paper.questions) {
      return res.status(400).json({ error: 'Missing paper data to export.' });
    }

    const approvedQs = paper.questions.filter((q: any) => q.isApproved);
    const exportCount = approvedQs.length > 0 ? approvedQs.length : paper.questions.length;
    const targetQuestions = approvedQs.length > 0 ? approvedQs : paper.questions;

    // Group target questions by Section / Subject -> Topic
    const sectionsGroup: Record<string, Record<string, any[]>> = {};
    targetQuestions.forEach((q: any) => {
      const sec = q.section || 'General Intelligence & Reasoning';
      const top = q.topic || 'General';
      if (!sectionsGroup[sec]) sectionsGroup[sec] = {};
      if (!sectionsGroup[sec][top]) sectionsGroup[sec][top] = [];
      sectionsGroup[sec][top].push(q);
    });

    // Generate formatted HTML content
    let htmlContent = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${docTitle}</title></head><body style="font-family: Arial, sans-serif; padding: 20px; color: #1e293b;">`;
    htmlContent += `<h1 style="color: #312e81;">${paper.examName} (${paper.year})</h1>`;
    htmlContent += `<h2 style="color: #4f46e5;">Bilingual Question Bank — ${paper.shiftSet}</h2>`;
    htmlContent += `<p style="font-size: 12px; color: #64748b;">Exported: ${new Date().toLocaleDateString()} | Questions: ${exportCount}</p><hr/>`;

    Object.entries(sectionsGroup).forEach(([sectionName, topicsMap], secIdx) => {
      htmlContent += `<h2 style="background-color: #312e81; color: #ffffff; padding: 8px 12px;">SECTION ${secIdx + 1}: ${sectionName.toUpperCase()}</h2>`;
      Object.entries(topicsMap).forEach(([topicName, qList]) => {
        htmlContent += `<h3 style="color: #4338ca; background-color: #eef2ff; padding: 6px 10px;">TOPIC: ${topicName}</h3>`;
        qList.forEach((q: any) => {
          htmlContent += `<div style="border: 1px solid #cbd5e1; padding: 10px; margin-bottom: 12px; border-radius: 6px;">`;
          htmlContent += `<p><strong>Q${q.qNo} [English]:</strong> ${q.questionEng}</p>`;
          htmlContent += `<p><strong>Options:</strong> (A) ${q.optionsEng?.a} | (B) ${q.optionsEng?.b} | (C) ${q.optionsEng?.c} | (D) ${q.optionsEng?.d}</p>`;
          htmlContent += `<p><strong>Correct:</strong> Option (${(q.correctOption || 'a').toUpperCase()}) ${q.correctOptionValueEng || ''}</p>`;
          htmlContent += `<p><strong>Solution:</strong> ${q.solutionEng}</p>`;
          htmlContent += `<hr style="border-top: 1px dashed #e2e8f0;"/>`;
          htmlContent += `<p><strong>Q${q.qNo} [हिन्दी]:</strong> ${q.questionHin}</p>`;
          htmlContent += `<p><strong>विकल्प:</strong> (A) ${q.optionsHin?.a} | (B) ${q.optionsHin?.b} | (C) ${q.optionsHin?.c} | (D) ${q.optionsHin?.d}</p>`;
          htmlContent += `<p><strong>हल:</strong> ${q.solutionHin}</p>`;
          htmlContent += `</div>`;
        });
      });
    });
    htmlContent += `</body></html>`;

    let realDocUrl = `https://docs.google.com/document/u/0/create`;
    let fileIdCreated = '';

    // If Google OAuth access token is provided, upload directly to Google Drive as a native Google Doc!
    if (accessToken) {
      try {
        const metadata = {
          name: docTitle || `${paper.examName} Approved Question Bank`,
          mimeType: 'application/vnd.google-apps.document',
        };

        const boundary = '-------314159265358979323846';
        const delimiter = "\r\n--" + boundary + "\r\n";
        const close_delim = "\r\n--" + boundary + "--";

        const multipartRequestBody =
          delimiter +
          'Content-Type: application/json\r\n\r\n' +
          JSON.stringify(metadata) +
          delimiter +
          'Content-Type: text/html\r\n\r\n' +
          htmlContent +
          close_delim;

        const driveRes = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': `multipart/related; boundary="${boundary}"`,
          },
          body: multipartRequestBody,
        });

        if (driveRes.ok) {
          const driveData = await driveRes.json();
          if (driveData.id) {
            fileIdCreated = driveData.id;
            realDocUrl = `https://docs.google.com/document/d/${driveData.id}/edit`;
            console.log('Successfully created Google Doc in Drive with ID:', fileIdCreated);
          }
        } else {
          const errText = await driveRes.text();
          console.warn('Google Drive API upload returned status:', driveRes.status, errText);
        }
      } catch (driveErr) {
        console.warn('Google Drive API call error:', driveErr);
      }
    }

    return res.json({
      success: true,
      message: fileIdCreated
        ? `Successfully saved document directly to your Google Drive as "${docTitle}".`
        : `Generated question bank document with ${exportCount} approved question(s). Click below to open in Google Docs or download.`,
      docTitle: docTitle || `${paper.examName} Approved Question Bank`,
      folderName: folderName || 'Bilingual Question Banks',
      exportedCount: exportCount,
      docUrl: realDocUrl,
    });
  } catch (err: any) {
    console.error('Error exporting to Google Docs:', err);
    return res.status(500).json({ error: 'Export failed: ' + err.message });
  }
});

// ==================== VITE SERVER INTEGRATION ==================== //

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
