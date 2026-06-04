interface GradeResponse {
  marks: number;
  feedback?: string;
}

// Initialize OpenAI client lazily
let openaiClient: any = null;

async function getOpenAIClient() {
  if (!openaiClient && import.meta.env.VITE_OPENAI_API_KEY) {
    // Dynamic import to avoid loading OpenAI SDK if no API key
    const { default: OpenAI } = await import('openai');
    openaiClient = new OpenAI({
      apiKey: import.meta.env.VITE_OPENAI_API_KEY,
      dangerouslyAllowBrowser: true
    });
  }
  return openaiClient;
}

function basicGrading(userAnswer: string, correctAnswer: string, maxMarks: number): GradeResponse {
  const userAnswerLower = userAnswer.toLowerCase().trim();
  const correctAnswerLower = correctAnswer.toLowerCase().trim();
  
  if (userAnswerLower === correctAnswerLower) {
    return { marks: maxMarks };
  }
  
  // Special handling for variance-type questions
  if (correctAnswerLower.includes('variance')) {
    let marks = 0;
    if (userAnswerLower.includes('variance')) marks += 1;
    if (userAnswerLower.includes('higher') || userAnswerLower.includes('greater') || 
        userAnswerLower.includes('larger') || userAnswerLower.includes('more')) {
      marks += 1;
    }
    return { marks };
  }
  
  // Keyword matching for partial credit
  const correctKeywords = correctAnswerLower.split(' ').filter(w => w.length > 3);
  const matchedKeywords = correctKeywords.filter(word => 
    userAnswerLower.includes(word)
  );
  
  return { 
    marks: Math.floor((matchedKeywords.length / Math.max(correctKeywords.length, 1)) * maxMarks)
  };
}

export async function gradeAnswer(
  userAnswer: string, 
  correctAnswer: string,
  maxMarks: number,
  questionContext?: string,
  solutionImageUrl?: string,
  model?: 'basic' | 'vision'
): Promise<GradeResponse> {
  // If OpenAI API key is not available or user answer is empty, fall back to basic grading
  if (!import.meta.env.VITE_OPENAI_API_KEY || !userAnswer || !userAnswer.trim()) {
    // If no answer provided, return 0 marks
    if (!userAnswer || !userAnswer.trim()) {
      return { marks: 0, feedback: 'No answer provided' };
    }
    return basicGrading(userAnswer, correctAnswer, maxMarks);
  }

  try {
    const openai = await getOpenAIClient();
    if (!openai) {
      return basicGrading(userAnswer, correctAnswer, maxMarks);
    }

    // Use vision model if specified AND solution image is provided
    if (model === 'vision' && solutionImageUrl) {
      // Convert relative paths to absolute URLs
      let imageUrl = solutionImageUrl;
      if (solutionImageUrl.startsWith('/')) {
        const origin = window.location.origin;
        imageUrl = origin + solutionImageUrl;
      }
      
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a mathematics grading assistant. You will be shown an image containing the marking scheme/solution. Grade the student's answer based on this marking scheme. CRITICAL GRADING RULE: If the student provides the correct final answer (the numerical value or expression that appears as the final answer in the marking scheme), award FULL MARKS regardless of whether they show working. For example, if the marking scheme shows the final answer as '2.97 ms^-1' and the student writes '2.97', they get full marks. Only give partial marks if their answer is incorrect or incomplete. Look carefully at the marking guide in the image to understand how marks should be allocated for partial credit."
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `
Question Context: ${questionContext || 'No context provided'}
Student Answer: ${userAnswer}
Total marks available: ${maxMarks}

Please examine the marking scheme in the attached image and grade the student's answer accordingly.

REMEMBER: If the student provides the correct final answer from the marking scheme (even without units or working), award FULL MARKS (${maxMarks}).

Return response in this JSON format:
{
  "marks": number (0-${maxMarks}),
  "feedback": "Brief explanation of marking"
}`
              },
              {
                type: "image_url",
                image_url: {
                  url: imageUrl,
                  detail: "high"
                }
              }
            ]
          }
        ],
        response_format: { type: "json_object" }
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      return { 
        marks: result.marks || 0,
        feedback: result.feedback
      };
    }

    // Text-based grading
    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo",
      messages: [
        {
          role: "system",
          content: "You are a mathematics grading assistant. Grade the answer and return only the marks awarded based on the marking scheme. IMPORTANT: Award full marks if the student provides the correct final answer, even without showing work. Give partial marks according to the marking scheme for incomplete or partially correct answers."
        },
        {
          role: "user",
          content: `
Question: ${questionContext || 'No context provided'}
Student Answer: ${userAnswer}
Marking Scheme/Correct Answer: ${correctAnswer}
Total marks available: ${maxMarks}

Grade the student's answer based on the marking scheme. Remember to award full marks for correct final answers.

Return response in this JSON format:
{
  "marks": number (0-${maxMarks}),
  "feedback": "Brief explanation of marking"
}`
        }
      ],
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return { 
      marks: result.marks || 0,
      feedback: result.feedback
    };
  } catch (error) {
    if (error instanceof Error && error.message.includes('rate limit')) {
      throw error;
    }
    console.error('Falling back to basic grading due to API error:', error);
    return basicGrading(userAnswer, correctAnswer, maxMarks);
  }
}
