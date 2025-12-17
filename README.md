# Gemini Local Chat

This is a full-featured chatbot application that runs locally on your machine, powered by the Gemini API.

## Features

- **Clean, ChatGPT-style Interface**: A modern, responsive chat UI with message bubbles, timestamps, and a scrollable history.
- **Conversation History**: Maintains multi-turn conversation history for each session.
- **Gemini Powered**: Integrates with Google's Gemini LLM for intelligent responses.
- **Dark Mode**: Supports both light and dark themes.
- **Save Chat Logs**: Option to save your conversation history to a local JSON file.
- **Local First**: Runs entirely on your local machine. No cloud services required for storage.

## Getting Started

Follow these instructions to get the chatbot up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or later)
- `npm` (usually comes with Node.js)

### Installation

1.  **Clone the repository or download the source code.**

2.  **Install dependencies:**
    Open your terminal, navigate to the project directory, and run:
    ```bash
    npm install
    ```

3.  **Set up your API Key:**
    You will need a Gemini API key from Google AI Studio.
    
    a. Create a file named `.env.local` in the root of the project directory.
    
    b. Add your API key to this file:
    ```
    GOOGLE_GENAI_API_KEY=YOUR_API_KEY_HERE
    ```
    Replace `YOUR_API_KEY_HERE` with your actual Gemini API key. The `.env.local` file is included in `.gitignore` by default to keep your key secure.

### Running the Application

1.  **Start the development server:**
    ```bash
    npm run dev
    ```

2.  **Open the application:**
    Open your web browser and go to [http://localhost:9002](http://localhost:9002) (or the URL shown in your terminal).

You should now see the Gemini Local Chat interface and can start a conversation!

## How to Use

- **Sending Messages**: Type your message in the input box at the bottom and press `Enter` or click the send button.
- **Dark Mode**: Use the sun/moon icon in the top right to toggle between light and dark modes.
- **Clear Chat**: Click the eraser icon to clear the current conversation.
- **Save Chat**: Click the save icon to download a JSON file of your current conversation.
