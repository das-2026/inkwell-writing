#!/usr/bin/env python3
"""
Flask server to proxy Claude, OpenAI, and ElevenLabs API calls for the Inkwell app.
This avoids CORS issues with direct browser-to-API calls.
"""
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import anthropic
import openai
import requests
import os
import traceback

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)
CORS(app)

# Initialize clients
anthropic_key = os.environ.get("ANTHROPIC_API_KEY")
if not anthropic_key:
    print("WARNING: ANTHROPIC_API_KEY not set. Claude API calls will fail.")
anthropic_client = anthropic.Anthropic(api_key=anthropic_key) if anthropic_key else None

openai_key = os.environ.get("OPENAI_API_KEY")
if not openai_key:
    print("WARNING: OPENAI_API_KEY not set. OpenAI API calls will fail.")
openai.api_key = openai_key

elevenlabs_key = os.environ.get("ELEVENLABS_API_KEY")
if not elevenlabs_key:
    print("WARNING: ELEVENLABS_API_KEY not set. ElevenLabs API calls will fail.")

# ElevenLabs base URL
ELEVENLABS_BASE_URL = "https://api.elevenlabs.io/v1"

@app.route('/api/grade-essay', methods=['POST'])
def grade_essay():
    """Grade an essay using Claude API."""
    try:
        if not anthropic_client:
            return jsonify({
                'success': False,
                'error': 'ANTHROPIC_API_KEY not configured on server'
            }), 500
            
        data = request.json
        system_prompt = data.get('system', 'You are a skilled English writing teacher.')
        user_prompt = data.get('prompt', '')
        
        if not user_prompt:
            return jsonify({'error': 'No essay provided'}), 400
        
        # Call Claude API
        message = anthropic_client.messages.create(
            model="claude-3-5-sonnet-20241022",
            max_tokens=1024,
            system=system_prompt,
            messages=[{"role": "user", "content": user_prompt}]
        )
        
        # Return the response
        return jsonify({
            'success': True,
            'feedback': message.content[0].text
        })
        
    except Exception as e:
        print(f"Error in grade_essay: {str(e)}")
        traceback.print_exc()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/grade-essay-openai', methods=['POST'])
def grade_essay_openai():
    """Grade an essay using OpenAI API."""
    try:
        if not openai_key:
            return jsonify({
                'success': False,
                'error': 'OPENAI_API_KEY not configured on server'
            }), 500
            
        data = request.json
        system_prompt = data.get('system', 'You are a skilled English writing teacher.')
        user_prompt = data.get('prompt', '')
        
        if not user_prompt:
            return jsonify({'error': 'No essay provided'}), 400
        
        # Call OpenAI API
        response = openai.ChatCompletion.create(
            model="gpt-4",
            max_tokens=1024,
            system=system_prompt,
            messages=[{"role": "user", "content": user_prompt}]
        )
        
        # Return the response
        return jsonify({
            'success': True,
            'feedback': response.choices[0].message.content
        })
        
    except Exception as e:
        print(f"Error in grade_essay_openai: {str(e)}")
        traceback.print_exc()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/text-to-speech', methods=['POST'])
def text_to_speech():
    """Convert text to speech using ElevenLabs API."""
    try:
        if not elevenlabs_key:
            return jsonify({
                'success': False,
                'error': 'ELEVENLABS_API_KEY not configured on server'
            }), 500
            
        data = request.json
        text = data.get('text', '')
        voice_id = data.get('voice_id', 'EXAVITQu4vr4xnSDxMaL')  # Default voice
        
        if not text:
            return jsonify({'error': 'No text provided'}), 400
        
        # Call ElevenLabs API
        url = f"{ELEVENLABS_BASE_URL}/text-to-speech/{voice_id}"
        headers = {
            "xi-api-key": elevenlabs_key,
            "Content-Type": "application/json"
        }
        payload = {
            "text": text,
            "model_id": "eleven_monolingual_v1",
            "voice_settings": {
                "stability": 0.5,
                "similarity_boost": 0.75
            }
        }
        
        response = requests.post(url, headers=headers, json=payload)
        
        if response.status_code != 200:
            return jsonify({
                'success': False,
                'error': f'ElevenLabs API error: {response.status_code}'
            }), response.status_code
        
        # Return audio data as base64
        import base64
        audio_base64 = base64.b64encode(response.content).decode('utf-8')
        
        return jsonify({
            'success': True,
            'audio': f'data:audio/mpeg;base64,{audio_base64}'
        })
        
    except Exception as e:
        print(f"Error in text_to_speech: {str(e)}")
        traceback.print_exc()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/list-voices', methods=['GET'])
def list_voices():
    """Get available ElevenLabs voices."""
    try:
        if not elevenlabs_key:
            return jsonify({
                'success': False,
                'error': 'ELEVENLABS_API_KEY not configured on server'
            }), 500
        
        url = f"{ELEVENLABS_BASE_URL}/voices"
        headers = {"xi-api-key": elevenlabs_key}
        
        response = requests.get(url, headers=headers)
        
        if response.status_code != 200:
            return jsonify({
                'success': False,
                'error': f'ElevenLabs API error: {response.status_code}'
            }), response.status_code
        
        return jsonify({
            'success': True,
            'voices': response.json().get('voices', [])
        })
        
    except Exception as e:
        print(f"Error in list_voices: {str(e)}")
        traceback.print_exc()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint."""
    return jsonify({'status': 'ok'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
