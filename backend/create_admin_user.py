"""
Create an admin user with properly hashed password
"""
from sqlalchemy.orm import Session
from passlib.context import CryptContext
from database.database import engine, SessionLocal
from models.models import User
from datetime import datetime

# Password hashing configuration
pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")

def create_admin_user():
    db = SessionLocal()
    try:
        # Check if user already exists
        existing_user = db.query(User).filter(User.email == "admin@email.com").first()
        if existing_user:
            print("Admin user already exists. Updating password...")
            # Update password
            existing_user.password_hash = pwd_context.hash("password123")
            db.commit()
            print("✅ Admin password updated!")
            print(f"Email: admin@email.com")
            print(f"Password: password123")
        else:
            # Create new admin user
            hashed_password = pwd_context.hash("password123")
            admin_user = User(
                name="Admin User",
                email="admin@email.com",
                password_hash=hashed_password,
                role="admin",
                created_at=datetime.utcnow()
            )
            db.add(admin_user)
            db.commit()
            db.refresh(admin_user)
            print("✅ Admin user created successfully!")
            print(f"ID: {admin_user.id}")
            print(f"Name: {admin_user.name}")
            print(f"Email: {admin_user.email}")
            print(f"Password: password123")
            print(f"Role: {admin_user.role}")
    except Exception as e:
        print(f"❌ Error: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    print("=" * 50)
    print("Creating Admin User")
    print("=" * 50)
    create_admin_user()
    print("\nYou can now login with:")
    print("  Email: admin@email.com")
    print("  Password: password123")
    print("\n⚠️  Remember to change this password after first login!")
