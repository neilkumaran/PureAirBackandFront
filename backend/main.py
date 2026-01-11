from flask import Flask, jsonify, request, make_response
from flask_cors import CORS
import json
import bcrypt
import secrets
import os
import uuid
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app, supports_credentials=True, origins=['http://localhost:5173'])

# Store active sessions (in production, use Redis or database)
sessions = {}

# Ensure uploads directory exists
UPLOADS_DIR = 'private/uploads'
os.makedirs(UPLOADS_DIR, exist_ok=True)

def load_users():
    with open('private/users.json', 'r') as f:
        return json.load(f)

def save_users(data):
    with open('private/users.json', 'w') as f:
        json.dump(data, f, indent=2)

def load_submissions():
    with open('private/submissions.json', 'r') as f:
        return json.load(f)

def save_submissions(data):
    with open('private/submissions.json', 'w') as f:
        json.dump(data, f, indent=2)

def get_user_by_username(username):
    users_data = load_users()
    for user in users_data['users']:
        if user['username'] == username:
            return user
    return None

def update_last_login(username):
    users_data = load_users()
    for user in users_data['users']:
        if user['username'] == username:
            user['last_login'] = datetime.now().strftime('%Y-%m-%d %H:%M')
            break
    save_users(users_data)

def create_session(username, role):
    token = secrets.token_hex(32)
    sessions[token] = {
        'username': username,
        'role': role,
        'expires': datetime.now() + timedelta(hours=24)
    }
    return token

def validate_session(token):
    if token not in sessions:
        return None
    session = sessions[token]
    if datetime.now() > session['expires']:
        del sessions[token]
        return None
    return session

def get_token_from_cookie():
    return request.cookies.get('token')

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    
    users_data = load_users()
    
    for user in users_data['users']:
        if user['username'] == username:
            if bcrypt.checkpw(password.encode(), user['password'].encode()):
                update_last_login(username)
                token = create_session(username, user['role'])
                response = make_response(jsonify({
                    "success": True,
                    "message": "Login successful",
                    "role": user['role']
                }))
                response.set_cookie(
                    'token',
                    token,
                    httponly=True,
                    secure=False,  # Set to True in production with HTTPS
                    samesite='Lax',
                    max_age=86400  # 24 hours
                )
                return response
            else:
                return jsonify({"success": False, "message": "Invalid credentials"}), 401
    
    return jsonify({"success": False, "message": "Invalid credentials"}), 401

@app.route('/api/validate', methods=['GET'])
def validate():
    token = get_token_from_cookie()
    
    session = validate_session(token)
    if session:
        return jsonify({
            "valid": True,
            "username": session['username'],
            "role": session['role']
        })
    return jsonify({"valid": False}), 401

@app.route('/api/logout', methods=['POST'])
def logout():
    token = get_token_from_cookie()
    if token and token in sessions:
        del sessions[token]
    response = make_response(jsonify({"success": True}))
    response.set_cookie('token', '', expires=0, httponly=True)
    return response

@app.route('/api/users', methods=['GET'])
def get_users():
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session or session['role'] != 'admin':
        return jsonify({"error": "Unauthorized"}), 401
    
    users_data = load_users()
    # Return users without passwords
    safe_users = []
    for user in users_data['users']:
        safe_users.append({
            "username": user['username'],
            "name": user['name'],
            "role": user['role'],
            "created_at": user['created_at'],
            "last_login": user.get('last_login')
        })
    
    return jsonify({"users": safe_users})

@app.route('/api/users', methods=['POST'])
def add_user():
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session or session['role'] != 'admin':
        return jsonify({"error": "Unauthorized"}), 401
    
    data = request.get_json()
    username = data.get('username')
    name = data.get('name')
    password = data.get('password')
    role = data.get('role')
    
    if not username or not name or not password or not role:
        return jsonify({"success": False, "message": "All fields are required"}), 400
    
    if role not in ['admin', 'volunteer']:
        return jsonify({"success": False, "message": "Invalid role"}), 400
    
    users_data = load_users()
    
    # Check if username already exists
    for user in users_data['users']:
        if user['username'] == username:
            return jsonify({"success": False, "message": "Username already exists"}), 400
    
    # Hash password
    hashed_password = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()
    
    # Generate new user ID (random unique number)
    while True:
        new_id = int.from_bytes(os.urandom(6), 'big')
        if not any(u.get('id') == new_id for u in users_data['users']):
            break
    
    # Create new user
    new_user = {
        "id": new_id,
        "username": username,
        "password": hashed_password,
        "name": name,
        "role": role,
        "created_at": datetime.now().strftime("%Y-%m-%d %H:%M"),
        "last_login": None
    }
    
    users_data['users'].append(new_user)
    save_users(users_data)
    
    return jsonify({"success": True, "message": f"User '{username}' created successfully"})

@app.route('/api/users/<username>', methods=['DELETE'])
def delete_user(username):
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session or session['role'] != 'admin':
        return jsonify({"error": "Unauthorized"}), 401
    
    users_data = load_users()
    
    # Find the user
    user_to_delete = None
    for user in users_data['users']:
        if user['username'] == username:
            user_to_delete = user
            break
    
    if not user_to_delete:
        return jsonify({"success": False, "message": "User not found"}), 404
    
    # Prevent deleting the root admin account
    if user_to_delete['username'] == 'admin':
        return jsonify({"success": False, "message": "Cannot delete the root admin account"}), 403
    
    # Remove the user
    users_data['users'] = [u for u in users_data['users'] if u['username'] != username]
    save_users(users_data)
    
    return jsonify({"success": True, "message": f"User '{username}' deleted successfully"})

@app.route('/api/upload', methods=['POST'])
def upload_csv():
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    if 'file' not in request.files:
        return jsonify({"success": False, "message": "No file provided"}), 400
    
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({"success": False, "message": "No file selected"}), 400
    
    # Validate file extension
    if not file.filename.lower().endswith('.csv'):
        return jsonify({"success": False, "message": "Only CSV files are allowed"}), 400
    
    # File size validation (max 5MB)
    file.seek(0, 2)  # Seek to end
    file_size = file.tell()
    file.seek(0)  # Seek back to beginning
    
    if file_size > 5 * 1024 * 1024:  # 5MB
        return jsonify({"success": False, "message": "File size must be less than 5MB"}), 400
    
    if file_size == 0:
        return jsonify({"success": False, "message": "File is empty"}), 400
    
    # Read and validate CSV content
    try:
        content = file.read().decode('utf-8')
        file.seek(0)  # Reset for saving later
        
        lines = content.strip().split('\n')
        if len(lines) < 2:
            return jsonify({"success": False, "message": "CSV must have a header row and at least one data row"}), 400
        
        # Validate header row exists and has columns
        headers = lines[0].split(',')
        if len(headers) < 1 or all(h.strip() == '' for h in headers):
            return jsonify({"success": False, "message": "CSV must have valid column headers"}), 400
        
        # Count data rows
        data_rows = len(lines) - 1
        
    except UnicodeDecodeError:
        return jsonify({"success": False, "message": "File must be a valid UTF-8 encoded CSV"}), 400
    except Exception as e:
        return jsonify({"success": False, "message": f"Invalid CSV format: {str(e)}"}), 400
    
    # Get user info for submission tracking
    user = get_user_by_username(session['username'])
    if not user:
        return jsonify({"success": False, "message": "User not found"}), 400
    
    # Generate random filename
    random_filename = f"{uuid.uuid4().hex}.csv"
    file_path = os.path.join(UPLOADS_DIR, random_filename)
    
    # Save the file
    file.save(file_path)
    
    # Create submission record
    submissions_data = load_submissions()
    
    # Generate submission ID (random unique number)
    while True:
        new_id = int.from_bytes(os.urandom(6), 'big')
        if not any(s.get('id') == new_id for s in submissions_data['submissions']):
            break
    
    # Create display name: username-YYYY-MM-DD
    submit_date = datetime.now().strftime('%Y-%m-%d')
    display_name = f"{session['username']}-{submit_date}"
    
    # Status: 1=pending, 2=approved, 3=rejected
    submission = {
        "id": new_id,
        "filename": random_filename,
        "display_name": display_name,
        "user_id": user['id'],
        "status": 1,  # pending
        "row_count": data_rows,
        "submitted_at": datetime.now().strftime('%Y-%m-%d %H:%M')
    }
    
    submissions_data['submissions'].append(submission)
    save_submissions(submissions_data)
    
    # Return info about the upload
    return jsonify({
        "success": True,
        "message": "File uploaded successfully",
        "submission_id": new_id,
        "display_name": display_name
    })

@app.route('/api/submissions', methods=['GET'])
def get_submissions():
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    user = get_user_by_username(session['username'])
    if not user:
        return jsonify({"error": "User not found"}), 400
    
    submissions_data = load_submissions()
    
    # If admin, return all submissions; otherwise only user's submissions
    if session['role'] == 'admin':
        submissions = submissions_data['submissions']
    else:
        submissions = [s for s in submissions_data['submissions'] if s['user_id'] == user['id']]
    
    # Add status text for readability
    status_map = {1: 'pending', 2: 'approved', 3: 'rejected'}
    for s in submissions:
        s['status_text'] = status_map.get(s['status'], 'unknown')
    
    return jsonify({"submissions": submissions})

@app.route('/api/volunteers', methods=['GET'])
def get_volunteers():
    """Get all volunteer users (admin only)"""
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session or session['role'] != 'admin':
        return jsonify({"error": "Unauthorized"}), 401
    
    users_data = load_users()
    submissions_data = load_submissions()
    
    volunteers = []
    for user in users_data['users']:
        if user['role'] == 'volunteer':
            # Count submissions for this volunteer
            submission_count = len([s for s in submissions_data['submissions'] if s['user_id'] == user['id']])
            volunteers.append({
                "id": user['id'],
                "username": user['username'],
                "name": user['name'],
                "submission_count": submission_count
            })
    
    return jsonify({"volunteers": volunteers})

@app.route('/api/volunteers/<int:user_id>/submissions', methods=['GET'])
def get_volunteer_submissions(user_id):
    """Get submissions for a specific volunteer (admin only)"""
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session or session['role'] != 'admin':
        return jsonify({"error": "Unauthorized"}), 401
    
    submissions_data = load_submissions()
    
    # Filter submissions for this user
    user_submissions = [s for s in submissions_data['submissions'] if s['user_id'] == user_id]
    
    # Add status text
    status_map = {1: 'pending', 2: 'approved', 3: 'rejected'}
    for s in user_submissions:
        s['status_text'] = status_map.get(s['status'], 'unknown')
    
    return jsonify({"submissions": user_submissions})

@app.route('/api/submissions/<int:submission_id>', methods=['GET'])
def get_submission_file(submission_id):
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    user = get_user_by_username(session['username'])
    if not user:
        return jsonify({"error": "User not found"}), 400
    
    submissions_data = load_submissions()
    
    # Find the submission
    submission = None
    for s in submissions_data['submissions']:
        if s['id'] == submission_id:
            submission = s
            break
    
    if not submission:
        return jsonify({"error": "Submission not found"}), 404
    
    # Check if user has access (must be owner or admin)
    if session['role'] != 'admin' and submission['user_id'] != user['id']:
        return jsonify({"error": "Unauthorized"}), 403
    
    # Read the CSV file
    file_path = os.path.join(UPLOADS_DIR, submission['filename'])
    if not os.path.exists(file_path):
        return jsonify({"error": "File not found"}), 404
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        return jsonify({
            "success": True,
            "display_name": submission['display_name'],
            "content": content
        })
    except Exception as e:
        return jsonify({"error": f"Failed to read file: {str(e)}"}), 500

@app.route('/api/submissions/<int:submission_id>/status', methods=['PATCH'])
def update_submission_status(submission_id):
    """Update submission status (admin only)"""
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session or session['role'] != 'admin':
        return jsonify({"error": "Unauthorized"}), 401
    
    data = request.get_json()
    new_status = data.get('status')
    
    if new_status not in [1, 2, 3]:
        return jsonify({"error": "Invalid status. Use 1=pending, 2=approved, 3=rejected"}), 400
    
    submissions_data = load_submissions()
    
    # Find and update the submission
    for s in submissions_data['submissions']:
        if s['id'] == submission_id:
            s['status'] = new_status
            save_submissions(submissions_data)
            status_map = {1: 'pending', 2: 'approved', 3: 'rejected'}
            return jsonify({
                "success": True,
                "message": f"Submission status updated to {status_map[new_status]}"
            })
    
    return jsonify({"error": "Submission not found"}), 404

@app.route('/api/submissions/<int:submission_id>', methods=['DELETE'])
def delete_submission(submission_id):
    """Delete a submission (user can delete own, admin can delete any)"""
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    user = get_user_by_username(session['username'])
    if not user:
        return jsonify({"error": "User not found"}), 400
    
    submissions_data = load_submissions()
    
    # Find the submission
    submission = None
    for s in submissions_data['submissions']:
        if s['id'] == submission_id:
            submission = s
            break
    
    if not submission:
        return jsonify({"error": "Submission not found"}), 404
    
    # Check if user has access (must be owner or admin)
    if session['role'] != 'admin' and submission['user_id'] != user['id']:
        return jsonify({"error": "Unauthorized"}), 403
    
    # Delete the file
    file_path = os.path.join(UPLOADS_DIR, submission['filename'])
    if os.path.exists(file_path):
        os.remove(file_path)
    
    # Remove from submissions list
    submissions_data['submissions'] = [s for s in submissions_data['submissions'] if s['id'] != submission_id]
    save_submissions(submissions_data)
    
    return jsonify({"success": True, "message": "Submission deleted successfully"})

@app.route('/api/submissions/<int:submission_id>/download', methods=['GET'])
def download_submission(submission_id):
    """Download a CSV file (user can download own, admin can download any)"""
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    user = get_user_by_username(session['username'])
    if not user:
        return jsonify({"error": "User not found"}), 400
    
    submissions_data = load_submissions()
    
    # Find the submission
    submission = None
    for s in submissions_data['submissions']:
        if s['id'] == submission_id:
            submission = s
            break
    
    if not submission:
        return jsonify({"error": "Submission not found"}), 404
    
    # Check if user has access (must be owner or admin)
    if session['role'] != 'admin' and submission['user_id'] != user['id']:
        return jsonify({"error": "Unauthorized"}), 403
    
    # Read the file
    file_path = os.path.join(UPLOADS_DIR, submission['filename'])
    if not os.path.exists(file_path):
        return jsonify({"error": "File not found"}), 404
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Sanitize filename to prevent header injection
        safe_filename = submission["display_name"].replace('"', '').replace('\n', '').replace('\r', '')
        
        response = make_response(content)
        response.headers['Content-Type'] = 'text/csv'
        response.headers['Content-Disposition'] = f'attachment; filename="{safe_filename}.csv"'
        return response
    except Exception as e:
        return jsonify({"error": f"Failed to read file: {str(e)}"}), 500

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get dashboard statistics"""
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    user = get_user_by_username(session['username'])
    if not user:
        return jsonify({"error": "User not found"}), 400
    
    users_data = load_users()
    submissions_data = load_submissions()
    
    if session['role'] == 'admin':
        # Admin stats
        total_volunteers = len([u for u in users_data['users'] if u['role'] == 'volunteer'])
        total_admins = len([u for u in users_data['users'] if u['role'] == 'admin'])
        total_submissions = len(submissions_data['submissions'])
        pending_count = len([s for s in submissions_data['submissions'] if s['status'] == 1])
        approved_count = len([s for s in submissions_data['submissions'] if s['status'] == 2])
        rejected_count = len([s for s in submissions_data['submissions'] if s['status'] == 3])
        
        # Recent submissions (last 5)
        recent = sorted(submissions_data['submissions'], key=lambda x: x['submitted_at'], reverse=True)[:5]
        for r in recent:
            # Get username for each submission
            for u in users_data['users']:
                if u['id'] == r['user_id']:
                    r['submitted_by'] = u['name']
                    break
        
        return jsonify({
            "success": True,
            "stats": {
                "total_volunteers": total_volunteers,
                "total_admins": total_admins,
                "total_submissions": total_submissions,
                "pending_submissions": pending_count,
                "approved_submissions": approved_count,
                "rejected_submissions": rejected_count,
                "recent_submissions": recent
            }
        })
    else:
        # Volunteer stats
        user_submissions = [s for s in submissions_data['submissions'] if s['user_id'] == user['id']]
        total_submissions = len(user_submissions)
        pending_count = len([s for s in user_submissions if s['status'] == 1])
        approved_count = len([s for s in user_submissions if s['status'] == 2])
        rejected_count = len([s for s in user_submissions if s['status'] == 3])
        
        return jsonify({
            "success": True,
            "stats": {
                "total_submissions": total_submissions,
                "pending_submissions": pending_count,
                "approved_submissions": approved_count,
                "rejected_submissions": rejected_count
            }
        })

@app.route('/api/change-password', methods=['POST'])
def change_password():
    """Change password - users change their own, admins can reset any user's password"""
    token = get_token_from_cookie()
    session = validate_session(token)
    
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    data = request.get_json()
    target_username = data.get('username')
    target_user_id = data.get('target_user_id')
    current_password = data.get('current_password')
    new_password = data.get('new_password')
    
    if not new_password or len(new_password) < 6:
        return jsonify({"success": False, "message": "New password must be at least 6 characters"}), 400
    
    users_data = load_users()
    current_user = get_user_by_username(session['username'])
    
    if not current_user:
        return jsonify({"error": "User not found"}), 400
    
    # If admin is resetting another user's password (by username or user_id)
    if session['role'] == 'admin' and (target_username or target_user_id):
        target_user = None
        
        if target_user_id:
            # Find user by ID
            for user in users_data['users']:
                if user.get('id') == target_user_id:
                    target_user = user
                    break
        elif target_username and target_username != session['username']:
            # Find user by username
            for user in users_data['users']:
                if user['username'] == target_username:
                    target_user = user
                    break
        
        if target_user and target_user['username'] != session['username']:
            # Admin can reset any user's password without knowing current password
            hashed_password = bcrypt.hashpw(new_password.encode(), bcrypt.gensalt()).decode()
            target_user['password'] = hashed_password
            save_users(users_data)
            return jsonify({"success": True, "message": f"Password reset for {target_user['username']}"})
        elif not target_user:
            return jsonify({"success": False, "message": "User not found"}), 404
    
    # User changing their own password - must verify current password
    if not current_password:
        return jsonify({"success": False, "message": "Current password is required"}), 400
    
    # Verify current password
    if not bcrypt.checkpw(current_password.encode(), current_user['password'].encode()):
        return jsonify({"success": False, "message": "Current password is incorrect"}), 401
    
    # Update password
    for user in users_data['users']:
        if user['username'] == session['username']:
            hashed_password = bcrypt.hashpw(new_password.encode(), bcrypt.gensalt()).decode()
            user['password'] = hashed_password
            save_users(users_data)
            return jsonify({"success": True, "message": "Password changed successfully"})
    
    return jsonify({"error": "Failed to update password"}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
