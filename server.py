"""
Flask Backend for PicBackground Remover Website
With User Authentication (Login/Signup)
"""

from flask import Flask, request, send_file, jsonify, send_from_directory, session, redirect, url_for
from flask_cors import CORS
from PIL import Image
from rembg import remove
import io
import os
import sqlite3
import hashlib
import secrets
from datetime import datetime, timedelta
from functools import wraps

app = Flask(__name__, static_folder='.', static_url_path='')
app.secret_key = secrets.token_hex(32)  # Secure secret key
CORS(app, supports_credentials=True)

# Configuration
MAX_SIZE = 10 * 1024 * 1024  # 10MB max file size
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'webp', 'bmp'}
DATABASE = 'users.db'

def get_db():
    """Get database connection."""
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """Initialize database with users table."""
    conn = get_db()
    conn.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            images_processed INTEGER DEFAULT 0,
            is_premium INTEGER DEFAULT 0
        )
    ''')
    conn.execute('''
        CREATE TABLE IF NOT EXISTS sessions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            token TEXT UNIQUE NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            expires_at TIMESTAMP NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')
    conn.commit()
    conn.close()
    print("✅ Database initialized")

def hash_password(password):
    """Hash password with SHA-256."""
    return hashlib.sha256(password.encode()).hexdigest()

def login_required(f):
    """Decorator to require login for routes."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            return jsonify({'error': 'Authentication required', 'login_required': True}), 401
        return f(*args, **kwargs)
    return decorated_function

def allowed_file(filename):
    """Check if file extension is allowed."""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/')
def index():
    """Serve the main page."""
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    """Serve static files (CSS, JS, images)."""
    return send_from_directory('.', path)

# ========================================
# Authentication Routes
# ========================================

@app.route('/api/signup', methods=['POST'])
def signup():
    """User signup endpoint."""
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    username = data.get('username', '').strip()
    email = data.get('email', '').strip()
    password = data.get('password', '')
    
    # Validation
    if not username or not email or not password:
        return jsonify({'error': 'All fields are required'}), 400
    
    if len(username) < 3:
        return jsonify({'error': 'Username must be at least 3 characters'}), 400
    
    if len(password) < 6:
        return jsonify({'error': 'Password must be at least 6 characters'}), 400
    
    if '@' not in email or '.' not in email:
        return jsonify({'error': 'Invalid email address'}), 400
    
    try:
        conn = get_db()
        
        # Check if user exists
        existing = conn.execute(
            'SELECT id FROM users WHERE username = ? OR email = ?',
            (username, email)
        ).fetchone()
        
        if existing:
            conn.close()
            return jsonify({'error': 'Username or email already exists'}), 409
        
        # Create user
        hashed_password = hash_password(password)
        conn.execute(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            (username, email, hashed_password)
        )
        conn.commit()
        
        # Get user info
        user = conn.execute(
            'SELECT id, username, email, created_at FROM users WHERE username = ?',
            (username,)
        ).fetchone()
        
        conn.close()
        
        # Create session
        session['user_id'] = user['id']
        session['username'] = user['username']
        session['email'] = user['email']
        
        return jsonify({
            'success': True,
            'message': 'Account created successfully!',
            'user': {
                'id': user['id'],
                'username': user['username'],
                'email': user['email']
            }
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/login', methods=['POST'])
def login():
    """User login endpoint."""
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    username_or_email = data.get('username', '').strip()
    password = data.get('password', '')
    
    if not username_or_email or not password:
        return jsonify({'error': 'Username/email and password required'}), 400
    
    try:
        conn = get_db()
        hashed_password = hash_password(password)
        
        # Find user
        user = conn.execute(
            '''SELECT id, username, email, password, is_premium, images_processed 
               FROM users 
               WHERE (username = ? OR email = ?) AND password = ?''',
            (username_or_email, username_or_email, hashed_password)
        ).fetchone()
        
        conn.close()
        
        if not user:
            return jsonify({'error': 'Invalid credentials'}), 401
        
        # Create session
        session['user_id'] = user['id']
        session['username'] = user['username']
        session['email'] = user['email']
        session['is_premium'] = user['is_premium']
        
        return jsonify({
            'success': True,
            'message': f'Welcome back, {user["username"]}!',
            'user': {
                'id': user['id'],
                'username': user['username'],
                'email': user['email'],
                'is_premium': bool(user['is_premium']),
                'images_processed': user['images_processed']
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/logout', methods=['POST'])
def logout():
    """User logout endpoint."""
    session.clear()
    return jsonify({'success': True, 'message': 'Logged out successfully'})

@app.route('/api/user', methods=['GET'])
@login_required
def get_user():
    """Get current user info."""
    return jsonify({
        'success': True,
        'user': {
            'id': session['user_id'],
            'username': session['username'],
            'email': session['email'],
            'is_premium': session.get('is_premium', False)
        }
    })

@app.route('/api/check-auth', methods=['GET'])
def check_auth():
    """Check if user is authenticated."""
    if 'user_id' in session:
        return jsonify({
            'success': True,
            'authenticated': True,
            'user': {
                'id': session['user_id'],
                'username': session['username'],
                'email': session['email']
            }
        })
    return jsonify({
        'success': True,
        'authenticated': False
    })

# ========================================
# Background Removal (with user tracking)
# ========================================

@app.route('/remove-background', methods=['POST'])
@login_required
def remove_background():
    """Remove background from uploaded image."""
    
    # Check if file is in request
    if 'image' not in request.files:
        return jsonify({'error': 'No image provided'}), 400
    
    file = request.files['image']
    
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    if not allowed_file(file.filename):
        return jsonify({'error': 'File type not allowed'}), 400
    
    try:
        # Read image
        image_data = file.read()
        
        if len(image_data) > MAX_SIZE:
            return jsonify({'error': 'File size exceeds 10MB limit'}), 400
        
        # Open image
        input_image = Image.open(io.BytesIO(image_data))
        
        if input_image.mode in ('RGBA', 'LA', 'P'):
            input_image = input_image.convert('RGBA')
        else:
            input_image = input_image.convert('RGB')
        
        # Remove background
        output_image = remove(input_image)
        
        # Update user's image count
        conn = get_db()
        conn.execute(
            'UPDATE users SET images_processed = images_processed + 1 WHERE id = ?',
            (session['user_id'],)
        )
        conn.commit()
        conn.close()
        
        # Save to bytes
        img_byte_arr = io.BytesIO()
        output_image.save(img_byte_arr, format='PNG')
        img_byte_arr.seek(0)
        
        return send_file(
            img_byte_arr,
            mimetype='image/png',
            as_attachment=True,
            download_name='no-background.png'
        )
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/health')
def health():
    """Health check endpoint."""
    return jsonify({'status': 'healthy', 'message': 'Server is running'})

if __name__ == '__main__':
    print("=" * 60)
    print("   🎨 PicBackground Remover Server")
    print("   🔐 With User Authentication")
    print("=" * 60)
    
    # Initialize database
    init_db()
    
    print("\n   ✅ Server starting...")
    print("   🌐 Open: http://localhost:5000")
    print("\n" + "=" * 60)
    
    # Run Flask app
    app.run(debug=True, host='0.0.0.0', port=5000)
