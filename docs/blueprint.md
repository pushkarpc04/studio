# **App Name**: Gemini Local Chat

## Core Features:

- Message Input: Input field for users to type and send messages to the chatbot.
- Real-time Message Streaming: Display the AI's responses in real time, streaming the text as it is generated.
- Conversation History: Maintain and display a scrollable history of messages between the user and the chatbot.
- Gemini Integration: Connect to the Gemini API to receive AI-generated responses based on user input.
- Local Server: Implement a local server to handle incoming chat requests and send them to the Gemini API, also handling error and retries. The server uses a tool to determine whether information should be incorporated in the reply.
- Session Management: Store and manage conversation history for each user session on the server side.
- Chat Log Saving: Optionally save conversation logs to a local JSON file for record-keeping.

## Style Guidelines:

- Primary color: Deep purple (#6750A4) to convey intelligence and sophistication.
- Background color: Light gray (#F2F0F4), a very desaturated shade of purple, for a clean interface.
- Accent color: Teal (#4FD1C5), for interactive elements and highlights.
- Body and headline font: 'Inter' sans-serif for a clean, modern user interface.
- Use minimalist icons for common actions like sending messages or clearing the chat.
- Implement a clean layout similar to ChatGPT, with a clear separation between the input area and the chat history.
- Use subtle animations to indicate loading states and new messages.