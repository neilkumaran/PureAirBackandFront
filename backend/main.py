"""PureAir Backend API Server

This Flask application serves as the backend API for the PureAir volunteer management system.
It provides endpoints for:
- User authentication and session management
- User account management (admin only)
- CSV file upload and management
- Volunteer submission tracking and approval workflow
- Dashboard statistics

Security Features:
- Password hashing with bcrypt
- Session-based authentication with secure tokens
- Role-based access control (admin/volunteer)
- HTTP-only cookies for session tokens

Data Storage:
- users.json: User accounts and credentials
- submissions.json: CSV submission metadata
- private/uploads/: Uploaded CSV files
"""

from flask import Flask, jsonify, request, make_response
from flask_cors import CORS
import json
import bcrypt
import secrets
import os
import uuid
from datetime import datetime, timedelta

# Initialize Flask application
app = Flask(__name__)

# Enable CORS for frontend communication
# supports_credentials allows cookies to be sent with requests
CORS(app, supports_credentials=True, origins=['http://localhost:5173'])

# In-memory session storage
# Note: In production, use Redis or a database for session persistence
# Format: {token: {username, role, expires}}
sessions = {}

# Directory for storing uploaded CSV files
UPLOADS_DIR = 'private/uploads'
os.makedirs(UPLOADS_DIR, exist_ok=True)

def load_users():
    """
    Load user data from the JSON database.
    
    Returns:
        dict: User database containing {'users': [list of user objects]}
    """
    with open('private/users.json', 'r') as f:
        return json.load(f)


def save_users(data):
    """
    Save user data to the JSON database.
    
    Args:
        data (dict): Complete user database structure with 'users' key
    """
    with open('private/users.json', 'w') as f:
        json.dump(data, f, indent=2)


def load_submissions():
    """
    Load submission data from the JSON database.
    
    Returns:
        dict: Submissions database containing {'submissions': [list of submission objects]}
    """
    with open('private/submissions.json', 'r') as f:
        return json.load(f)


def save_submissions(data):
    """
    Save submission data to the JSON database.
    
    Args:
        data (dict): Complete submissions database structure with 'submissions' key
    """
    with open('private/submissions.json', 'w') as f:
        json.dump(data, f, indent=2)

def get_user_by_username(username):
    """
    Find and return a user by their username.
    
    Args:
        username (str): Username to search for
        
    Returns:
        dict: User object if found, None otherwise
    """
    users_data = load_users()
    for user in users_data['users']:
        if user['username'] == username:
            return user
    return None


def update_last_login(username):
    """
    Update the last login timestamp for a user.
    
    Args:
        username (str): Username of the user to update
        
    Note:
        This is called automatically after successful authentication
    """
    users_data = load_users()
    for user in users_data['users']:
        if user['username'] == username:
            user['last_login'] = datetime.now().strftime('%Y-%m-%d %H:%M')
            break
    save_users(users_data)


def create_session(username, role):
    """
    Create a new session for an authenticated user.
    
    Args:
        username (str): Username of the authenticated user
        role (str): User role ('admin' or 'volunteer')
        
    Returns:
        str: Secure session token (64-character hex string)
        
    Note:
        Sessions expire after 24 hours
    """
    token = secrets.token_hex(32)
    sessions[token] = {
        'username': username,
        'role': role,
        'expires': datetime.now() + timedelta(hours=24)
    }
    return token


def validate_session(token):
    """
    Validate a session token and return session data if valid.
    
    Args:
        token (str): Session token to validate
        
    Returns:
        dict: Session data {username, role, expires} if valid, None otherwise
        
    Note:
        Expired sessions are automatically deleted from the sessions dict
    """
    if token not in sessions:
        return None
    session = sessions[token]
    if datetime.now() > session['expires']:
        del sessions[token]
        return None
    return session


def get_token_from_cookie():
    """
    Extract the session token from the request cookies.
    
    Returns:
        str: Session token if present, None otherwise
    """
    return request.cookies.get('token')

@app.route('/api/login', methods=['POST'])
def login():
    """
    Authenticate a user and create a session.
    
    Request Body:
        username (str): User's username
        password (str): User's plain text password
        
    Returns:
        200: Login successful with session cookie
             {success: true, message: str, role: str}
        401: Invalid credentials
             {success: false, message: str}
             
    Side Effects:
        - Updates user's last_login timestamp
        - Creates a new session in memory
        - Sets HTTP-only session cookie
    """
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    
    users_data = load_users()
    
    # Search for user by username
    for user in users_data['users']:
        if user['username'] == username:
            # Verify password using bcrypt
            if bcrypt.checkpw(password.encode(), user['password'].encode()):
                # Update login tracking
                update_last_login(username)
                
                # Create session and get token
                token = create_session(username, user['role'])
                
                # Build response with user role
                response = make_response(jsonify({
                    "success": True,
                    "message": "Login successful",
                    "role": user['role']
                }))
                
                # Set secure session cookie
                response.set_cookie(
                    'token',
                    token,
                    httponly=True,  # Prevent JavaScript access for security
                    secure=False,   # Set to True in production with HTTPS
                    samesite='Lax', # CSRF protection
                    max_age=86400   # 24 hours expiration
                )
                return response
            else:
                # Password incorrect
                return jsonify({"success": False, "message": "Invalid credentials"}), 401
    
    # Username not found
    return jsonify({"success": False, "message": "Invalid credentials"}), 401

@app.route('/api/validate', methods=['GET'])
def validate():
    """
    Validate the current user's session.
    
    Uses the session token from the cookie to verify authentication status.
    
    Returns:
        200: Session is valid
             {valid: true, username: str, role: str}
        401: Session is invalid or expired
             {valid: false}
             
    Note:
        This endpoint is typically called by the frontend on page load
        to check if the user is still authenticated
    """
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
    """
    Log out the current user by destroying their session.
    
    Returns:
        200: Logout successful
             {success: true}
             
    Side Effects:
        - Removes session from in-memory store
        - Clears the session cookie by setting it to expire immediately
    """
    token = get_token_from_cookie()
    
    # Remove session from memory if it exists
    if token and token in sessions:
        del sessions[token]
    
    # Clear the cookie
    response = make_response(jsonify({"success": True}))
    response.set_cookie('token', '', expires=0, httponly=True)
    return response

@app.route('/api/users', methods=['GET'])
def get_users():
    """
    Get a list of all users (admin only).
    
    Authorization:
        Requires admin role
        
    Returns:
        200: List of users (excluding passwords)
             {users: [{username, name, role, created_at, last_login}]}
        401: Not authenticated or not an admin
             {error: str}
             
    Security:
        Passwords are explicitly excluded from the response
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify admin authorization
    if not session or session['role'] != 'admin':
        return jsonify({"error": "Unauthorized"}), 401
    
    users_data = load_users()
    
    # Strip sensitive data (passwords) from response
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
    """
    Create a new user account (admin only).
    
    Authorization:
        Requires admin role
        
    Request Body:
        username (str): Unique username
        name (str): Full name
        password (str): Plain text password
        role (str): 'admin' or 'volunteer'
        
    Returns:
        200: User created successfully
             {success: true, message: str}
        400: Validation error (missing fields, invalid role, duplicate username)
             {success: false, message: str}
        401: Not authenticated or not an admin
             {error: str}
             
    Business Logic:
        - Generates unique random ID for the user
        - Hashes password with bcrypt before storage
        - Initializes last_login as None
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify admin authorization
    if not session or session['role'] != 'admin':
        return jsonify({"error": "Unauthorized"}), 401
    
    data = request.get_json()
    username = data.get('username')
    name = data.get('name')
    password = data.get('password')
    role = data.get('role')
    
    # Validate required fields
    if not username or not name or not password or not role:
        return jsonify({"success": False, "message": "All fields are required"}), 400
    
    # Validate role is one of the allowed values
    if role not in ['admin', 'volunteer']:
        return jsonify({"success": False, "message": "Invalid role"}), 400
    
    users_data = load_users()
    
    # Check for duplicate username
    for user in users_data['users']:
        if user['username'] == username:
            return jsonify({"success": False, "message": "Username already exists"}), 400
    
    # Hash password for secure storage
    hashed_password = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()
    
    # Generate a unique random user ID (48-bit random number)
    while True:
        new_id = int.from_bytes(os.urandom(6), 'big')
        # Ensure ID is unique
        if not any(u.get('id') == new_id for u in users_data['users']):
            break
    
    # Create new user object
    new_user = {
        "id": new_id,
        "username": username,
        "password": hashed_password,
        "name": name,
        "role": role,
        "created_at": datetime.now().strftime("%Y-%m-%d %H:%M"),
        "last_login": None
    }
    
    # Add user and persist to database
    users_data['users'].append(new_user)
    save_users(users_data)
    
    return jsonify({"success": True, "message": f"User '{username}' created successfully"})

@app.route('/api/users/<username>', methods=['DELETE'])
def delete_user(username):
    """
    Delete a user account (admin only).
    
    Authorization:
        Requires admin role
        
    Path Parameters:
        username (str): Username of the user to delete
        
    Returns:
        200: User deleted successfully
             {success: true, message: str}
        401: Not authenticated or not an admin
             {error: str}
        403: Attempting to delete protected 'admin' account
             {success: false, message: str}
        404: User not found
             {success: false, message: str}
             
    Protection:
        The root 'admin' account cannot be deleted to prevent lockout
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify admin authorization
    if not session or session['role'] != 'admin':
        return jsonify({"error": "Unauthorized"}), 401
    
    users_data = load_users()
    
    # Find the user to delete
    user_to_delete = None
    for user in users_data['users']:
        if user['username'] == username:
            user_to_delete = user
            break
    
    if not user_to_delete:
        return jsonify({"success": False, "message": "User not found"}), 404
    
    # Prevent deletion of the root admin account to avoid lockout
    if user_to_delete['username'] == 'admin':
        return jsonify({"success": False, "message": "Cannot delete the root admin account"}), 403
    
    # Remove user from the database
    users_data['users'] = [u for u in users_data['users'] if u['username'] != username]
    save_users(users_data)
    
    return jsonify({"success": True, "message": f"User '{username}' deleted successfully"})

@app.route('/api/upload', methods=['POST'])
def upload_csv():
    """
    Upload a CSV file for volunteer data submission.
    
    Authorization:
        Requires authentication (both admin and volunteer can upload)
        
    Request:
        Multipart form-data with 'file' field containing CSV file
        
    Returns:
        200: File uploaded successfully
             {success: true, message: str, submission_id: int, display_name: str}
        400: Validation error (various reasons)
             {success: false, message: str}
        401: Not authenticated
             {error: str}
             
    Validation Rules:
        - File extension must be .csv
        - File size must be under 5MB
        - File cannot be empty
        - Must have valid UTF-8 encoding
        - Must have header row and at least one data row
        - Header row must have at least one non-empty column
        
    Business Logic:
        - Generates unique random filename for storage
        - Creates submission record with status=1 (pending)
        - Display name format: username-YYYY-MM-DD
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify authentication (any role can upload)
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    # Check file presence in request
    if 'file' not in request.files:
        return jsonify({"success": False, "message": "No file provided"}), 400
    
    file = request.files['file']
    
    # Check file was actually selected
    if file.filename == '':
        return jsonify({"success": False, "message": "No file selected"}), 400
    
    # Validate file type by extension
    if not file.filename.lower().endswith('.csv'):
        return jsonify({"success": False, "message": "Only CSV files are allowed"}), 400
    
    # Check file size (max 5MB to prevent abuse)
    file.seek(0, 2)  # Seek to end of file
    file_size = file.tell()
    file.seek(0)      # Reset to beginning for later reading
    
    if file_size > 5 * 1024 * 1024:  # 5MB limit
        return jsonify({"success": False, "message": "File size must be less than 5MB"}), 400
    
    if file_size == 0:
        return jsonify({"success": False, "message": "File is empty"}), 400
    
    # Validate CSV content structure and encoding
    try:
        # Read and decode file content
        content = file.read().decode('utf-8')
        file.seek(0)  # Reset file pointer for saving later
        
        # Parse CSV lines
        lines = content.strip().split('\n')
        
        # Ensure CSV has header + at least one data row
        if len(lines) < 2:
            return jsonify({"success": False, "message": "CSV must have a header row and at least one data row"}), 400
        
        # Validate header row has meaningful content
        headers = lines[0].split(',')
        if len(headers) < 1 or all(h.strip() == '' for h in headers):
            return jsonify({"success": False, "message": "CSV must have valid column headers"}), 400
        
        # Count data rows (excluding header)
        data_rows = len(lines) - 1
        
    except UnicodeDecodeError:
        # File encoding is not UTF-8
        return jsonify({"success": False, "message": "File must be a valid UTF-8 encoded CSV"}), 400
    except Exception as e:
        # Catch any other parsing errors
        return jsonify({"success": False, "message": f"Invalid CSV format: {str(e)}"}), 400
    
    # Get full user object for ID reference
    user = get_user_by_username(session['username'])
    if not user:
        return jsonify({"success": False, "message": "User not found"}), 400
    
    # Generate secure random filename to prevent conflicts and path traversal
    random_filename = f"{uuid.uuid4().hex}.csv"
    file_path = os.path.join(UPLOADS_DIR, random_filename)
    
    # Save file to disk
    file.save(file_path)
    
    # Load submissions database
    submissions_data = load_submissions()
    
    # Generate unique submission ID (48-bit random number)
    while True:
        new_id = int.from_bytes(os.urandom(6), 'big')
        # Ensure ID is unique
        if not any(s.get('id') == new_id for s in submissions_data['submissions']):
            break
    
    # Create human-readable display name: username-YYYY-MM-DD
    submit_date = datetime.now().strftime('%Y-%m-%d')
    display_name = f"{session['username']}-{submit_date}"
    
    # Create submission record
    # Status codes: 1=pending, 2=approved, 3=rejected
    submission = {
        "id": new_id,
        "filename": random_filename,          # Internal storage filename
        "display_name": display_name,         # User-friendly name
        "user_id": user['id'],                # Link to user
        "status": 1,                           # Default to pending
        "row_count": data_rows,                # Number of data rows
        "submitted_at": datetime.now().strftime('%Y-%m-%d %H:%M')
    }
    
    # Add to database and persist
    submissions_data['submissions'].append(submission)
    save_submissions(submissions_data)
    
    # Return success with submission details
    return jsonify({
        "success": True,
        "message": "File uploaded successfully",
        "submission_id": new_id,
        "display_name": display_name
    })

@app.route('/api/submissions', methods=['GET'])
def get_submissions():
    """
    Get submissions list.
    
    Authorization:
        Requires authentication
        
    Returns:
        200: List of submissions
             {submissions: [{id, filename, display_name, user_id, status, status_text, row_count, submitted_at}]}
        400: User not found in database
             {error: str}
        401: Not authenticated
             {error: str}
             
    Access Control:
        - Admins see all submissions from all users
        - Volunteers only see their own submissions
        
    Note:
        Adds 'status_text' field to each submission for frontend display
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify authentication
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    # Get user object to check ID
    user = get_user_by_username(session['username'])
    if not user:
        return jsonify({"error": "User not found"}), 400
    
    submissions_data = load_submissions()
    
    # Role-based filtering: admins see all, volunteers see only their own
    if session['role'] == 'admin':
        submissions = submissions_data['submissions']
    else:
        submissions = [s for s in submissions_data['submissions'] if s['user_id'] == user['id']]
    
    # Convert numeric status to human-readable text
    status_map = {1: 'pending', 2: 'approved', 3: 'rejected'}
    for s in submissions:
        s['status_text'] = status_map.get(s['status'], 'unknown')
    
    return jsonify({"submissions": submissions})

@app.route('/api/volunteers', methods=['GET'])
def get_volunteers():
    """
    Get list of all volunteer users with submission counts (admin only).
    
    Authorization:
        Requires admin role
        
    Returns:
        200: List of volunteers
             {volunteers: [{id, username, name, submission_count}]}
        401: Not authenticated or not an admin
             {error: str}
             
    Note:
        Only includes users with role='volunteer'
        Calculates total submission count for each volunteer
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify admin authorization
    if not session or session['role'] != 'admin':
        return jsonify({"error": "Unauthorized"}), 401
    
    users_data = load_users()
    submissions_data = load_submissions()
    
    volunteers = []
    for user in users_data['users']:
        if user['role'] == 'volunteer':
            # Count total submissions by this volunteer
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
    """
    Get all submissions for a specific volunteer (admin only).
    
    Authorization:
        Requires admin role
        
    Path Parameters:
        user_id (int): User ID of the volunteer
        
    Returns:
        200: List of submissions for this volunteer
             {submissions: [{id, filename, display_name, user_id, status, status_text, row_count, submitted_at}]}
        401: Not authenticated or not an admin
             {error: str}
             
    Note:
        Used in admin dashboard to view a specific volunteer's work
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify admin authorization
    if not session or session['role'] != 'admin':
        return jsonify({"error": "Unauthorized"}), 401
    
    submissions_data = load_submissions()
    
    # Filter submissions by user_id
    user_submissions = [s for s in submissions_data['submissions'] if s['user_id'] == user_id]
    
    # Add human-readable status text
    status_map = {1: 'pending', 2: 'approved', 3: 'rejected'}
    for s in user_submissions:
        s['status_text'] = status_map.get(s['status'], 'unknown')
    
    return jsonify({"submissions": user_submissions})

@app.route('/api/submissions/<int:submission_id>', methods=['GET'])
def get_submission_file(submission_id):
    """
    Get the CSV file content for a submission.
    
    Authorization:
        Requires authentication
        User must be the owner or an admin
        
    Path Parameters:
        submission_id (int): ID of the submission
        
    Returns:
        200: File content
             {success: true, display_name: str, content: str}
        400: User not found
             {error: str}
        401: Not authenticated
             {error: str}
        403: User doesn't have access to this submission
             {error: str}
        404: Submission or file not found
             {error: str}
        500: File read error
             {error: str}
             
    Access Control:
        - Volunteers can only access their own submissions
        - Admins can access any submission
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify authentication
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    # Get user for access control check
    user = get_user_by_username(session['username'])
    if not user:
        return jsonify({"error": "User not found"}), 400
    
    submissions_data = load_submissions()
    
    # Find the requested submission
    submission = None
    for s in submissions_data['submissions']:
        if s['id'] == submission_id:
            submission = s
            break
    
    if not submission:
        return jsonify({"error": "Submission not found"}), 404
    
    # Verify access: user must own submission or be admin
    if session['role'] != 'admin' and submission['user_id'] != user['id']:
        return jsonify({"error": "Unauthorized"}), 403
    
    # Build file path and check existence
    file_path = os.path.join(UPLOADS_DIR, submission['filename'])
    if not os.path.exists(file_path):
        return jsonify({"error": "File not found"}), 404
    
    # Read and return file content
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        return jsonify({
            "success": True,
            "display_name": submission['display_name'],
            "content": content  # Raw CSV content as string
        })
    except Exception as e:
        return jsonify({"error": f"Failed to read file: {str(e)}"}), 500

@app.route('/api/submissions/<int:submission_id>/status', methods=['PATCH'])
def update_submission_status(submission_id):
    """
    Update the approval status of a submission (admin only).
    
    Authorization:
        Requires admin role
        
    Path Parameters:
        submission_id (int): ID of the submission to update
        
    Request Body:
        status (int): New status code
                      1 = pending
                      2 = approved
                      3 = rejected
                      
    Returns:
        200: Status updated successfully
             {success: true, message: str}
        400: Invalid status code
             {error: str}
        401: Not authenticated or not an admin
             {error: str}
        404: Submission not found
             {error: str}
             
    Use Case:
        Admins review volunteer submissions and approve or reject them
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify admin authorization
    if not session or session['role'] != 'admin':
        return jsonify({"error": "Unauthorized"}), 401
    
    data = request.get_json()
    new_status = data.get('status')
    
    # Validate status code
    if new_status not in [1, 2, 3]:
        return jsonify({"error": "Invalid status. Use 1=pending, 2=approved, 3=rejected"}), 400
    
    submissions_data = load_submissions()
    
    # Find submission and update status
    for s in submissions_data['submissions']:
        if s['id'] == submission_id:
            s['status'] = new_status
            save_submissions(submissions_data)
            
            # Return success with human-readable status
            status_map = {1: 'pending', 2: 'approved', 3: 'rejected'}
            return jsonify({
                "success": True,
                "message": f"Submission status updated to {status_map[new_status]}"
            })
    
    return jsonify({"error": "Submission not found"}), 404

@app.route('/api/submissions/<int:submission_id>', methods=['DELETE'])
def delete_submission(submission_id):
    """
    Delete a submission and its associated file.
    
    Authorization:
        Requires authentication
        User must be the owner or an admin
        
    Path Parameters:
        submission_id (int): ID of the submission to delete
        
    Returns:
        200: Submission deleted successfully
             {success: true, message: str}
        400: User not found
             {error: str}
        401: Not authenticated
             {error: str}
        403: User doesn't have access to delete this submission
             {error: str}
        404: Submission not found
             {error: str}
             
    Side Effects:
        - Deletes CSV file from disk
        - Removes submission record from database
        
    Access Control:
        - Volunteers can delete their own submissions
        - Admins can delete any submission
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify authentication
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    # Get user for access control
    user = get_user_by_username(session['username'])
    if not user:
        return jsonify({"error": "User not found"}), 400
    
    submissions_data = load_submissions()
    
    # Find the submission to delete
    submission = None
    for s in submissions_data['submissions']:
        if s['id'] == submission_id:
            submission = s
            break
    
    if not submission:
        return jsonify({"error": "Submission not found"}), 404
    
    # Verify access: user must own submission or be admin
    if session['role'] != 'admin' and submission['user_id'] != user['id']:
        return jsonify({"error": "Unauthorized"}), 403
    
    # Delete the physical file from disk
    file_path = os.path.join(UPLOADS_DIR, submission['filename'])
    if os.path.exists(file_path):
        os.remove(file_path)
    
    # Remove submission record from database
    submissions_data['submissions'] = [s for s in submissions_data['submissions'] if s['id'] != submission_id]
    save_submissions(submissions_data)
    
    return jsonify({"success": True, "message": "Submission deleted successfully"})

@app.route('/api/submissions/<int:submission_id>/download', methods=['GET'])
def download_submission(submission_id):
    """
    Download a CSV file as an attachment.
    
    Authorization:
        Requires authentication
        User must be the owner or an admin
        
    Path Parameters:
        submission_id (int): ID of the submission to download
        
    Returns:
        200: CSV file with Content-Disposition header for download
        400: User not found
             {error: str}
        401: Not authenticated
             {error: str}
        403: User doesn't have access to this submission
             {error: str}
        404: Submission or file not found
             {error: str}
        500: File read error
             {error: str}
             
    Security:
        - Sanitizes filename to prevent header injection attacks
        - Sets proper Content-Type and Content-Disposition headers
        
    Access Control:
        - Volunteers can download their own submissions
        - Admins can download any submission
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify authentication
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    # Get user for access control
    user = get_user_by_username(session['username'])
    if not user:
        return jsonify({"error": "User not found"}), 400
    
    submissions_data = load_submissions()
    
    # Find the requested submission
    submission = None
    for s in submissions_data['submissions']:
        if s['id'] == submission_id:
            submission = s
            break
    
    if not submission:
        return jsonify({"error": "Submission not found"}), 404
    
    # Verify access: user must own submission or be admin
    if session['role'] != 'admin' and submission['user_id'] != user['id']:
        return jsonify({"error": "Unauthorized"}), 403
    
    # Build file path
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
    """
    Get dashboard statistics for the current user.
    
    Authorization:
        Requires authentication
        
    Returns:
        200: Statistics object (content varies by role)
             Admin: {success: true, stats: {total_volunteers, total_admins, total_submissions,
                    pending_submissions, approved_submissions, rejected_submissions, recent_submissions}}
             Volunteer: {success: true, stats: {total_submissions, pending_submissions,
                        approved_submissions, rejected_submissions}}
        400: User not found
             {error: str}
        401: Not authenticated
             {error: str}
             
    Role-Based Data:
        - Admins receive system-wide statistics including all users and submissions
        - Volunteers receive only their personal submission statistics
        - Admin stats include 5 most recent submissions with submitter names
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify authentication
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    # Get user object
    user = get_user_by_username(session['username'])
    if not user:
        return jsonify({"error": "User not found"}), 400
    
    users_data = load_users()
    submissions_data = load_submissions()
    
    if session['role'] == 'admin':
        # Calculate system-wide statistics for admin dashboard
        
        # Count users by role
        total_volunteers = len([u for u in users_data['users'] if u['role'] == 'volunteer'])
        total_admins = len([u for u in users_data['users'] if u['role'] == 'admin'])
        
        # Count all submissions
        total_submissions = len(submissions_data['submissions'])
        
        # Count submissions by status (1=pending, 2=approved, 3=rejected)
        pending_count = len([s for s in submissions_data['submissions'] if s['status'] == 1])
        approved_count = len([s for s in submissions_data['submissions'] if s['status'] == 2])
        rejected_count = len([s for s in submissions_data['submissions'] if s['status'] == 3])
        
        # Get 5 most recent submissions, sorted by submission date
        recent = sorted(submissions_data['submissions'], key=lambda x: x['submitted_at'], reverse=True)[:5]
        
        # Add submitter name to each recent submission for display
        for r in recent:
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
        # Calculate personal statistics for volunteer dashboard
        
        # Filter to only this volunteer's submissions
        user_submissions = [s for s in submissions_data['submissions'] if s['user_id'] == user['id']]
        
        # Count total and breakdown by status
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
    """
    Change a user's password.
    
    Authorization:
        Requires authentication
        
    Request Body:
        new_password (str): New password (min 6 characters)
        current_password (str): Current password (required for self-change)
        target_username (str): Target user's username (admin only, optional)
        target_user_id (int): Target user's ID (admin only, optional)
        
    Returns:
        200: Password changed/reset successfully
             {success: true, message: str}
        400: Validation error (missing fields, weak password)
             {success: false, message: str} or {error: str}
        401: Current password incorrect or not authenticated
             {success: false, message: str} or {error: str}
        404: Target user not found (admin reset)
             {success: false, message: str}
        500: Failed to update password
             {error: str}
             
    Two Operation Modes:
        1. Self-change: User changes their own password
           - Requires current_password for verification
           - Works for both admin and volunteer roles
           
        2. Admin reset: Admin resets another user's password
           - Does NOT require current_password
           - Specify target via target_username or target_user_id
           - Only available to admin role
           
    Security:
        - Passwords must be at least 6 characters
        - All passwords are hashed with bcrypt before storage
        - Self-change requires current password verification
    """
    token = get_token_from_cookie()
    session = validate_session(token)
    
    # Verify authentication
    if not session:
        return jsonify({"error": "Unauthorized"}), 401
    
    data = request.get_json()
    target_username = data.get('username')
    target_user_id = data.get('target_user_id')
    current_password = data.get('current_password')
    new_password = data.get('new_password')
    
    # Validate new password strength
    if not new_password or len(new_password) < 6:
        return jsonify({"success": False, "message": "New password must be at least 6 characters"}), 400
    
    users_data = load_users()
    current_user = get_user_by_username(session['username'])
    
    if not current_user:
        return jsonify({"error": "User not found"}), 400
    
    # Admin password reset flow (for other users)
    if session['role'] == 'admin' and (target_username or target_user_id):
        target_user = None
        
        # Find target user by ID if provided
        if target_user_id:
            for user in users_data['users']:
                if user.get('id') == target_user_id:
                    target_user = user
                    break
        # Find target user by username if provided (and not self)
        elif target_username and target_username != session['username']:
            for user in users_data['users']:
                if user['username'] == target_username:
                    target_user = user
                    break
        
        # Reset target user's password (no current password needed)
        if target_user and target_user['username'] != session['username']:
            hashed_password = bcrypt.hashpw(new_password.encode(), bcrypt.gensalt()).decode()
            target_user['password'] = hashed_password
            save_users(users_data)
            return jsonify({"success": True, "message": f"Password reset for {target_user['username']}"})
        elif not target_user:
            return jsonify({"success": False, "message": "User not found"}), 404
    
    # Self password change flow (requires current password)
    if not current_password:
        return jsonify({"success": False, "message": "Current password is required"}), 400
    
    # Verify user knows their current password
    if not bcrypt.checkpw(current_password.encode(), current_user['password'].encode()):
        return jsonify({"success": False, "message": "Current password is incorrect"}), 401
    
    # Update current user's password
    for user in users_data['users']:
        if user['username'] == session['username']:
            hashed_password = bcrypt.hashpw(new_password.encode(), bcrypt.gensalt()).decode()
            user['password'] = hashed_password
            save_users(users_data)
            return jsonify({"success": True, "message": "Password changed successfully"})
    
    # Should never reach here
    return jsonify({"error": "Failed to update password"}), 500

# Application entry point
if __name__ == '__main__':
    # Run Flask development server
    # debug=True enables hot reload and detailed error pages
    # port=5000 is the default Flask port
    # Note: In production, use a proper WSGI server like Gunicorn or uWSGI
    app.run(debug=True, port=5000)
