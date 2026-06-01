# Quick Reference: Using APIs in Inkwell

## Installation (one-time setup)

```bash
# Install Python dependencies
pip install -r requirements.txt

# Copy environment template
cp .env.example .env

# Edit .env with your actual API keys
nano .env
```

## Running the App

```bash
# Terminal 1: Start API server
export ANTHROPIC_API_KEY="your-key"
export OPENAI_API_KEY="your-key"  
export ELEVENLABS_API_KEY="your-key"
python api_server.py

# Terminal 2: Start web server
cd /path/to/das-aitutor-app
python3 -m http.server 8001

# Open http://localhost:8001 in browser
```

## JavaScript: Calling the APIs

### Grade an essay with Claude
```javascript
const response = await fetch('http://localhost:5000/api/grade-essay', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    prompt: 'Evaluate this essay: ' + userEssay,
    system: 'You are an expert writing teacher.'
  })
});
const data = await response.json();
console.log(data.feedback);
```

### Grade with OpenAI
```javascript
const response = await fetch('http://localhost:5000/api/grade-essay-openai', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    prompt: 'Evaluate this essay: ' + userEssay,
    system: 'You are an expert writing teacher.'
  })
});
```

### Text-to-speech
```javascript
const response = await fetch('http://localhost:5000/api/text-to-speech', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: 'Hello, this is a lesson about writing.',
    voice_id: 'EXAVITQu4vr4xnSDxMaL'  // optional
  })
});
const data = await response.json();
const audio = new Audio(data.audio);
audio.play();
```

### Get available voices
```javascript
const response = await fetch('http://localhost:5000/api/list-voices');
const data = await response.json();
data.voices.forEach(voice => {
  console.log(`${voice.name}: ${voice.voice_id}`);
});
```

## Getting API Keys

| Service | URL | Time | Cost |
|---------|-----|------|------|
| Anthropic | console.anthropic.com | 2 min | Pay-as-you-go |
| OpenAI | platform.openai.com | 2 min | Pay-as-you-go (need billing) |
| ElevenLabs | elevenlabs.io | 2 min | Free tier (10k chars/mo) |

## Common Issues

| Issue | Solution |
|-------|----------|
| "API Error 500" | Check .env file, verify API keys |
| "Failed to fetch" | Ensure API server is running on port 5000 |
| "CORS error" | API server has CORS enabled automatically |
| "Port 5000 already in use" | Kill process or change port in api_server.py |

## Health Check

```bash
curl http://localhost:5000/api/health
# Should return: {"status":"ok"}
```
