import json
import bcrypt
from datetime import datetime

def hash_password(password):
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode(), salt).decode()

def create_admin():
    print("=== Create Admin Account ===\n")
    
    username = input("Enter admin username: ").strip()
    password = input("Enter admin password: ").strip()
    name = input("Enter admin name: ").strip()
    
    if not username or not password or not name:
        print("All fields are required!")
        return
    
    # Load existing users
    with open('private/users.json', 'r') as f:
        data = json.load(f)
    
    # Check if username already exists
    for user in data['users']:
        if user['username'] == username:
            print(f"Username '{username}' already exists!")
            return
    
    # Create new admin
    new_admin = {
        "username": username,
        "password": hash_password(password),
        "name": name,
        "role": "admin",
        "created_at": datetime.now().strftime("%Y-%m-%d %H:%M"),
        "last_login": None,
        "csvs": []
    }
    
    data['users'].append(new_admin)
    
    # Save back to file
    with open('private/users.json', 'w') as f:
        json.dump(data, f, indent=2)
    
    print(f"\nAdmin account '{username}' created successfully!")

if __name__ == '__main__':
    create_admin()
