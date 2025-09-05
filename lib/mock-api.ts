import { AIModel, AIParameters } from '@/types/ai';

export async function mockAIResponse(
  prompt: string,
  model: AIModel,
  parameters: AIParameters
) {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

  const responses = [
    "I understand you're looking for help with that. Let me break this down into manageable steps that we can work through together.",
    "That's an excellent question! Here are several approaches you could consider, each with their own advantages depending on your specific needs.",
    "Based on the context you've provided, I'd recommend starting with a systematic approach. Let me outline the key considerations.",
    "I can help you explore different perspectives on this topic. Here are some insights that might be valuable for your situation.",
    "Let me provide you with a comprehensive analysis of the options available, along with practical recommendations you can implement.",
  ];

  const randomResponse = responses[Math.floor(Math.random() * responses.length)];
  const tokens = Math.floor(Math.random() * 300) + 50;
  const processingTime = Math.floor(Math.random() * 2000) + 500;

  return {
    content: randomResponse + "\n\n" + generateContextualResponse(prompt, model.provider),
    tokens,
    processingTime,
  };
}

function generateContextualResponse(prompt: string, provider: string): string {
  const providerResponses = {
    openai: "This response is optimized using OpenAI's advanced language understanding capabilities.",
    anthropic: "I've approached this with Claude's focus on being helpful, harmless, and honest.",
    huggingface: "This response leverages the diverse model capabilities available through Hugging Face.",
    google: "Generated using Google's advanced AI technology for comprehensive understanding.",
    microsoft: "This response incorporates Microsoft's AI principles for responsible and effective assistance.",
  };

  return providerResponses[provider as keyof typeof providerResponses] || 
    "This response demonstrates the capabilities of advanced AI language models.";
}