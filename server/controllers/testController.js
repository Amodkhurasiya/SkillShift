const Test = require('../models/Test');
const { ChatGoogleGenerativeAI } = require("@langchain/google-genai");
const { PromptTemplate } = require("@langchain/core/prompts");
const { JsonOutputParser } = require("@langchain/core/output_parsers");

exports.generateTest = async (req, res) => {
  try {
    const { resumeText, difficulty, numberOfQuestions, topic } = req.body;

    if (!resumeText) {
      return res.status(400).json({ message: 'Resume text is required' });
    }

    console.log('Using Google API Key:', process.env.GOOGLE_API_KEY ? 'Present (' + process.env.GOOGLE_API_KEY.substring(0,5) + '...)' : 'MISSING');

    // Initialize Gemini (User requested 2.5-flash)
    const model = new ChatGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_API_KEY,
      model: "gemini-2.5-flash", 
      maxOutputTokens: 4096, // Increased to prevent truncation
      temperature: 0.7,
    });

    const formatInstructions = `You MUST respond with ONLY valid JSON. No markdown, no explanations, just pure JSON.
    Format:
    [
      {
        "questionText": "question here (keep concise, max 2 sentences)",
        "options": ["option1", "option2", "option3", "option4"],
        "correctAnswer": "option1"
      }
    ]
    `;

    const template = `You are an expert technical interviewer. 
    Based on the resume: "{resumeText}"
    
    Generate {numberOfQuestions} multiple choice questions of {difficulty} difficulty.
    Focus on: {topic}. Style: {style}.
    
    CRITICAL RULES:
    1. Return ONLY a JSON array. No markdown code blocks, no extra text.
    2. Keep questions CONCISE (max 2 sentences each)
    3. Keep options SHORT (max 10 words each)
    4. Ensure all JSON strings are properly closed
    
    {formatInstructions}
    `;

    const prompt = PromptTemplate.fromTemplate(template);
    
    const parser = new JsonOutputParser();

    const chain = prompt.pipe(model).pipe(parser);

    let result;
    try {
      result = await chain.invoke({
        resumeText: resumeText.substring(0, 1500),
        numberOfQuestions: numberOfQuestions || 5,
        difficulty: difficulty || 'Medium',
        topic: topic || 'General Tech',
        style: req.body.style || 'Conceptual',
        formatInstructions: formatInstructions,
      });
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError.message);
      
      // Fallback: try to extract JSON from the response manually
      try {
        const rawResponse = await model.invoke(
          await prompt.format({
            resumeText: resumeText.substring(0, 1500),
            numberOfQuestions: numberOfQuestions || 5,
            difficulty: difficulty || 'Medium',
            topic: topic || 'General Tech',
            style: req.body.style || 'Conceptual',
            formatInstructions: formatInstructions,
          })
        );
        
        let content = rawResponse.content;
        console.log("Raw AI Response:", content.substring(0, 500)); // Log first 500 chars
        
        // Remove markdown code blocks if present
        content = content.replace(/```json\s*/g, '').replace(/```\s*/g, '');
        
        // Try to extract JSON array
        let jsonMatch = content.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          // Clean up common JSON issues
          let jsonStr = jsonMatch[0]
            .replace(/\n/g, ' ')  // Remove newlines
            .replace(/\s+/g, ' ')  // Normalize spaces
            .replace(/,\s*]/g, ']')  // Remove trailing commas
            .replace(/,\s*}/g, '}'); // Remove trailing commas in objects
          
          result = JSON.parse(jsonStr);
          console.log("Successfully extracted JSON from fallback");
        } else {
          console.log("Could not find JSON array in response");
          throw new Error("Could not extract valid JSON from AI response");
        }
      } catch (fallbackError) {
        console.error("Fallback parsing failed:", fallbackError.message);
        return res.status(500).json({ 
          message: 'AI generated invalid response. Please try again or reduce the number of questions.',
          error: 'JSON_PARSE_ERROR'
        });
      }
    }

    const newTest = new Test({
      user: req.user.id,
      resumeText: resumeText.substring(0, 1000),
      questions: result, 
      totalQuestions: numberOfQuestions || 5,
      difficulty: difficulty || 'Medium',
      topic: topic || 'General Tech',
      duration: req.body.duration || 15,
      status: 'created'
    });

    await newTest.save();

    res.json({ testId: newTest._id, questions: result });

  } catch (err) {
    console.error("AI Generation Error:", err);
    res.status(500).json({ message: 'Failed to generate test', error: err.message });
  }
};

exports.submitTest = async (req, res) => {
    try {
        const { testId, answers } = req.body; 
        
        const test = await Test.findById(testId);
        if (!test) return res.status(404).json({ message: 'Test not found' });

        let score = 0;
        test.questions.forEach((q, index) => {
            // Save user's answer
            q.userAnswer = answers[index];
            // Check if correct
            if (answers[index] === q.correctAnswer) {
                score++;
            }
        });

        test.score = score;
        test.status = 'completed';
        await test.save();

        res.json({ score, total: test.totalQuestions });
        } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.getHistory = async (req, res) => {
    try {
        const tests = await Test.find({ user: req.user.id })
            .sort({ createdAt: -1 })
            .select('score totalQuestions difficulty topic createdAt status duration');
        res.json(tests);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.getTestById = async (req, res) => {
    try {
        const test = await Test.findById(req.params.id);
        
        if (!test) {
            return res.status(404).json({ message: 'Test not found' });
        }
        
        // Ensure the test belongs to the requesting user
        if (test.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Unauthorized' });
        }
        
        res.json(test);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};
