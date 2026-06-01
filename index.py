import os
import json
import mimetypes
from pathlib import Path
from anthropic import Anthropic
from openai import OpenAI
import requests
from dotenv import load_dotenv
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS

# Load environment variables
load_dotenv()

# Get the root directory (parent of api folder)
ROOT_DIR = Path(__file__).parent.parent

# Create Flask app
app = Flask(__name__, static_folder=str(ROOT_DIR), static_url_path='/')

# Enable CORS with proper headers for Vercel
CORS(app, resources={r"/api/*": {
    "origins": "*",
    "methods": ["GET", "POST", "OPTIONS"],
    "allow_headers": ["Content-Type"]
}})

# Initialize API clients with error handling
try:
    anthropic_client = Anthropic(api_key=os.environ.get('ANTHROPIC_API_KEY'))
except Exception as e:
    print(f"Warning: Anthropic client initialization failed: {e}")
    anthropic_client = None

try:
    openai_client = OpenAI(api_key=os.environ.get('OPENAI_API_KEY'))
except Exception as e:
    print(f"Warning: OpenAI client initialization failed: {e}")
    openai_client = None

elevenlabs_key = os.environ.get('ELEVENLABS_API_KEY')

@app.route('/api/health', methods=['GET', 'OPTIONS'])
def health():
    if request.method == 'OPTIONS':
        return '', 200
    return jsonify({'status': 'ok'}), 200

@app.route('/api/grade-essay', methods=['POST', 'OPTIONS'])
def grade_essay():
    if request.method == 'OPTIONS':
        return '', 200
    
    try:
        if not anthropic_client:
            return jsonify({'success': False, 'error': 'Anthropic API not configured'}), 500
        
        data = request.get_json()
        if not data:
            return jsonify({'success': False, 'error': 'No data provided'}), 400
        
        system = data.get('system')
        prompt = data.get('prompt')
        
        if not system or not prompt:
            return jsonify({'success': False, 'error': 'Missing system or prompt'}), 400
        
        message = anthropic_client.messages.create(
            model="claude-3-5-sonnet-20241022",
            max_tokens=1024,
            system=system,
            messages=[{"role": "user", "content": prompt}]
        )
        
        return jsonify({
            'success': True,
            'feedback': message.content[0].text
        }), 200
    except Exception as e:
        print(f'Error in grade_essay: {e}')
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/grade-essay-openai', methods=['POST', 'OPTIONS'])
def grade_essay_openai():
    if request.method == 'OPTIONS':
        return '', 200
    
    try:
        if not openai_client:
            return jsonify({'success': False, 'error': 'OpenAI API not configured'}), 500
        
        data = request.get_json()
        if not data:
            return jsonify({'success': False, 'error': 'No data provided'}), 400
        
        system = data.get('system')
        prompt = data.get('prompt')
        
        if not system or not prompt:
            return jsonify({'success': False, 'error': 'Missing system or prompt'}), 400
        
        response = openai_client.chat.completions.create(
            model="gpt-4",
            max_tokens=1024,
            messages=[
                {"role": "system", "content": system},
                {"role": "user", "content": prompt}
            ]
        )
        
        return jsonify({
            'success': True,
            'feedback': response.choices[0].message.content
        }), 200
    except Exception as e:
        print(f'Error in grade_essay_openai: {e}')
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/text-to-speech', methods=['POST', 'OPTIONS'])
def text_to_speech():
    if request.method == 'OPTIONS':
        return '', 200
    
    try:
        data = request.get_json()
        text = data.get('text')
        voice_id = data.get('voice_id', 'EXAVITQu4vr4xnSDxMaL')
        
        headers = {
            "xi-api-key": elevenlabs_key,
            "Content-Type": "application/json"
        }
        
        response = requests.post(
            f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}",
            headers=headers,
            json={"text": text}
        )
        
        if response.status_code == 200:
            return response.content, 200, {'Content-Type': 'audio/mpeg'}
        else:
            return jsonify({'error': 'Failed to generate speech'}), 500
    except Exception as e:
        print(f'Error in text_to_speech: {e}')
        return jsonify({'error': str(e)}), 500

@app.route('/api/list-voices', methods=['GET'])
def list_voices():
    try:
        headers = {"xi-api-key": elevenlabs_key}
        response = requests.get("https://api.elevenlabs.io/v1/voices", headers=headers)
        
        if response.status_code == 200:
            return jsonify(response.json()), 200
        else:
            return jsonify({'error': 'Failed to fetch voices'}), 500
    except Exception as e:
        print(f'Error in list_voices: {e}')
        return jsonify({'error': str(e)}), 500

# Serve static files from root directory
@app.route('/', methods=['GET'])
def serve_home():
    """Serve home.html at root"""
    file_path = ROOT_DIR / 'home.html'
    if file_path.exists():
        return send_file(str(file_path), mimetype='text/html')
    return jsonify({'error': 'home.html not found'}), 404

@app.route('/<path:path>', methods=['GET'])
def serve_file(path):
    """Serve any static file from root"""
    # Don't intercept API calls
    if path.startswith('api/'):
        return jsonify({'error': 'Not found'}), 404
    
    file_path = ROOT_DIR / path
    
    # Check if file exists
    if file_path.exists() and file_path.is_file():
        # Guess mimetype
        mimetype, _ = mimetypes.guess_type(str(file_path))
        if mimetype is None:
            mimetype = 'application/octet-stream'
        
        return send_file(str(file_path), mimetype=mimetype)
    
    # If requesting a route without extension, try .html
    html_path = ROOT_DIR / f'{path}.html'
    if html_path.exists() and html_path.is_file():
        return send_file(str(html_path), mimetype='text/html')
    
    # Try index.html for SPA routing
    index_path = ROOT_DIR / 'index.html'
    if index_path.exists() and index_path.is_file():
        return send_file(str(index_path), mimetype='text/html')
    
    return jsonify({'error': 'Not found'}), 404

if __name__ == '__main__':
    app.run(debug=True, port=5000)
