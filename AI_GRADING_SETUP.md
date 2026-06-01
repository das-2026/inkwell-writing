# Inkwell AI Grading Setup

The AI-Graded Exercises feature requires an Anthropic API key to work. Follow these steps to set it up:

## Setup Instructions

1. **Get an API Key**: Go to [Anthropic's Console](https://console.anthropic.com) and create an account (if you don't have one).

2. **Create an API Key**: 
   - Navigate to the "API keys" section
   - Click "Create Key" and copy the generated key

3. **Set the Environment Variable**:
   ```bash
   export ANTHROPIC_API_KEY="your-api-key-here"
   ```

4. **Start the API Server** (from the das-aitutor-app directory):
   ```bash
   ./.venv/bin/python api_server.py
   ```
   The server will run on `http://localhost:5000`

5. **Run the Main App** (in another terminal):
   ```bash
   python3 -m http.server 8001
   ```

6. **Open the App**: Navigate to `http://localhost:8001` in your browser

## Features

- **AI-Graded Exercises**: Submit essays from the Practice tab, and Claude will provide instant feedback on clarity, grammar, argument development, use of examples, and organization.

- **Module-Specific Grading**: The grading context changes based on the module you select (e.g., "Strong Sentences", "Argumentative Essays", etc.)

- **Immediate Feedback**: Get real-time suggestions for improvement with a warm, encouraging tone.

## Troubleshooting

- **"API Error 500"**: Make sure the API key is set and the API server is running
- **"Failed to fetch"**: Check that the API server is running on `http://localhost:5000`
- **Port conflicts**: If ports 5000 or 8001 are in use, you can modify them in the code

## Demo Without API Key

The practice features (rewrite, find main points, write from points, answer a question) work without an API key. Only the AI-Graded Exercises feature requires the API key.
