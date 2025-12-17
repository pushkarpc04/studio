'use server';

import { handleUserQueryWithRelevantInformation } from '@/ai/flows/handle-user-queries-with-relevant-information';
import type { Message } from '@/lib/types';
import { promises as fs } from 'fs';
import path from 'path';

export async function sendMessage(history: Message[]) {
  const historyForAI = history.map(msg => ({
    role: msg.role === 'user' ? ('user' as const) : ('assistant' as const),
    content: msg.content,
  }));
  const userQuery = history.findLast(h => h.role === 'user')?.content ?? '';
  const chatHistory = historyForAI.length > 1 ? historyForAI.slice(0, -1) : [];

  try {
    const result = await handleUserQueryWithRelevantInformation({
      query: userQuery,
      chatHistory: chatHistory,
    });
    return { success: true, response: result.response };
  } catch (e) {
    console.error(e);
    return {
      success: false,
      error: "Sorry, I couldn't get a response. Please try again.",
    };
  }
}

export async function saveChat(messages: Message[]) {
  try {
    const timestamp = new Date().toISOString().replace(/:/g, '-').replace(/\..+/, '');
    const filename = `chat-log-${timestamp}.json`;
    
    // In a real-world scenario, you might want to save this in a designated 'logs' directory.
    // For this example, we save to the project's root.
    const filePath = path.join(process.cwd(), filename);
    
    await fs.writeFile(filePath, JSON.stringify(messages, null, 2));
    
    return { success: true, path: filename };
  } catch (error) {
    console.error('Failed to save chat log:', error);
    return { success: false, error: 'Failed to save chat log.' };
  }
}
