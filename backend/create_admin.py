"""Admin Account Creation Script

This script provides a command-line interface for creating admin user accounts.
It handles password hashing, data validation, and stores user information securely.

Usage:
    python create_admin.py

Requires:
    - private/users.json file must exist with proper structure
"""

import json
import bcrypt
from datetime import datetime


def hash_password(password):
    """
    Securely hash a password using bcrypt.
    
    Args:
        password (str): Plain text password to hash
        
    Returns:
        str: Hashed password as a UTF-8 decoded string
        
    Note:
        Bcrypt automatically generates a salt for each password,
        making each hash unique even for identical passwords.
    """
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode(), salt).decode()


def create_admin():
    """
    Interactive function to create a new admin account.
    
    This function:
    1. Prompts for admin credentials (username, password, name)
    2. Validates that all fields are provided
    3. Checks for duplicate usernames
    4. Hashes the password securely
    5. Saves the new admin to the users database
    
    The function will exit early if:
    - Any required field is empty
    - The username already exists in the database
    """
    print("=== Create Admin Account ===\n")
    
    # Get admin credentials from user input
    username = input("Enter admin username: ").strip()
    password = input("Enter admin password: ").strip()
    name = input("Enter admin name: ").strip()
    
    # Validate that all fields are provided
    if not username or not password or not name:
        print("All fields are required!")
        return
    
    # Load existing users from the JSON database
    with open('private/users.json', 'r') as f:
        data = json.load(f)
    
    # Check for duplicate username to maintain uniqueness
    for user in data['users']:
        if user['username'] == username:
            print(f"Username '{username}' already exists!")
            return
    
    # Create new admin user object with all required fields
    new_admin = {
        "username": username,
        "password": hash_password(password),  # Store hashed password for security
        "name": name,
        "role": "admin",  # Set role as admin
        "created_at": datetime.now().strftime("%Y-%m-%d %H:%M"),
        "last_login": None,  # No login history for new accounts
        "csvs": []  # Initialize empty list for future CSV uploads
    }
    
    # Add the new admin to the users list
    data['users'].append(new_admin)
    
    # Persist changes to the database file
    with open('private/users.json', 'w') as f:
        json.dump(data, f, indent=2)
    
    print(f"\nAdmin account '{username}' created successfully!")

if __name__ == '__main__':
    create_admin()
