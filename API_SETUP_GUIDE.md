# API Setup Guide for Inkwell

This guide shows how to set up OpenAI, Anthropic (Claude), and ElevenLabs APIs for the Inkwell app.

## Quick Start

1. **Copy the environment template**:
   ```bash
   cp .env.example .env
   ```

2. **Get your API keys** (see sections below)

3. **Set environment variables**:
   ```bash
   export ANTHROPIC_API_KEY="your-key"
   export OPENAI_API_KEY="your-key"
   export ELEVENLABS_API_KEY="your-key"
   ```

4. **Install dependencies**:
   ```bash
   pip install flask flask-cors anthropic openai requests python-dotenv
   ```

5. **Start the API server**:
   ```bash
   python api_server.py
   ```

6. **In another terminal, start the web app**:
   ```bash
   python3 -m http.server 8001
   ```

7. **Open http://localhost:8001** in your browser

---

## API Keys Setup

### Anthropic (Claude)

1. Go to [https://console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Navigate to **API Keys** section
4. Click **Create Key**
5. Copy the key and save it securely
6. Set the environment variable:
   ```bash
   export ANTHROPIC_API_KEY="sk-ant-..."
   ```

**Used for**: Essay grading with Claude AI

---

### OpenAI

1. Go to [https://platform.openai.com](https://platform.openai.com)
2. Sign up or log in
3. Navigate to **API Keys** in the sidebar
4. Click **Create new secret key**
5. Copy the key immediately (you won't see it again)
6. Set the environment variable:
   ```bash
   export OPENAI_API_KEY="sk-..."
   ```

**Used for**: Alternative AI grading endpoint (`/api/grade-essay-openai`)

**Note**: Requires a paid account with billing configured.

---

### ElevenLabs

1. Go to [https://elevenlabs.io](https://elevenlabs.io)
2. Sign up (free tier available)
3. Navigate to **Profile** → **API Key**
4. Copy your API key
5. Set the environment variable:
   ```bash
   export ELEVENLABS_API_KEY="..."
   ```

**Used for**: Text-to-speech for lessons and content

**Free tier includes**: 10,000 characters/month

---

## API Endpoints

### Claude Grading (Anthropic)
```
POST /api/grade-essay
Content-Type: application/json

{
  "prompt": "User's essay text here",
  "system": "Optional custom system prompt"
}
```

### OpenAI Grading
```
POST /api/grade-essay-openai
Content-Type: application/json

{
  "prompt": "User's essay text here",
  "system": "Optional custom system prompt"
}
```

### Text-to-Speech (ElevenLabs)
```
POST /api/text-to-speech
Content-Type: application/json

{
  "text": "Text to convert to speech",
  "voice_id": "EXAVITQu4vr4xnSDxMaL"  // Optional, uses default if omitted
}
```

**Response**:
```json
{
  "success": true,
  "audio": "data:audio/mpeg;base64,..."
}
```

### List Available Voices (ElevenLabs)
```
GET /api/list-voices
```

**Response**:
```json
{
  "success": true,
  "voices": [
    {
      "voice_id": "...",
      "name": "Rachel",
      ...
    }
  ]
}
```

---

## Environment Variables with python-dotenv

If you prefer using a `.env` file instead of exporting variables:

1. Create a `.env` file in the project root:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   OPENAI_API_KEY=sk-...
   ELEVENLABS_API_KEY=...
   ```

2. Update `api_server.py` to load from `.env`:
   ```python
   from dotenv import load_dotenv
   load_dotenv()
   ```

3. Start the server normally:
   ```bash
   python api_server.py
   ```

---

## Troubleshooting

### "API Error 500"
- Check that your API keys are correct
- Ensure the API server is running on `http://localhost:5000`
- Check the terminal output for detailed error messages

### "Failed to fetch"
- Ensure the API server is running
- Check that CORS is enabled (it is in the current setup)
- Verify the endpoint URL is correct

### Port conflicts
- If port 5000 or 8001 are in use, modify in the code:
  - API server: Change `port=5000` in `api_server.py`
  - Web server: Run `python3 -m http.server 8002` for a different port

### API key not working
- Verify the key is correct (check for copy/paste errors)
- Ensure you're using the right key for the right service
- Check that the account has billing enabled (for OpenAI)
- Verify the API key hasn't been revoked

---

## Cost Considerations

### Anthropic (Claude)
- Pay-as-you-go pricing
- ~$0.003 per 1K input tokens, ~$0.015 per 1K output tokens

### OpenAI
- Pay-as-you-go pricing (requires billing)
- GPT-4: ~$0.03 per 1K input tokens, ~$0.06 per 1K output tokens
- GPT-3.5-turbo: Much cheaper (~$0.0005-$0.0015 per 1K tokens)

### ElevenLabs
- Free tier: 10,000 characters/month
- Paid plans start at ~$5/month for 100,000 characters

---

## Security Notes

- **Never commit `.env` file to Git** (add to `.gitignore`)
- **Never hardcode API keys** in your application
- Keep API keys secret and rotate them regularly
- Use server-side proxying (like this setup) to avoid exposing keys to the browser
- Monitor API usage for unexpected charges
