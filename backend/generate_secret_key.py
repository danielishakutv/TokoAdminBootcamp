#!/usr/bin/env python3
"""
Generate a secure SECRET_KEY for your .env file
Run this script and copy the output to your .env file
"""

import secrets

def generate_secret_key(length=32):
    """Generate a cryptographically secure secret key"""
    return secrets.token_urlsafe(length)

if __name__ == "__main__":
    print("=" * 60)
    print("SECRET KEY GENERATOR")
    print("=" * 60)
    print("\nGenerated SECRET_KEY for your .env file:\n")
    print(f"SECRET_KEY={generate_secret_key()}")
    print("\n" + "=" * 60)
    print("\n📋 Copy the line above to your .env file")
    print("🔒 Keep this key secret and secure!")
    print("⚠️  Never commit this key to version control")
    print("\n" + "=" * 60)
