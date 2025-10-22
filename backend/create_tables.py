"""
Database Table Creation Script for MySQL/MariaDB
This script creates all database tables with proper error handling
"""

from sqlalchemy import text, inspect
from database.database import engine, Base
from models import models, coursesModel, enrollmentsModel, AssignmentModel, SubmissionModel, certificates

def check_existing_tables():
    """Check which tables already exist"""
    inspector = inspect(engine)
    existing_tables = inspector.get_table_names()
    print(f"Existing tables: {existing_tables}")
    return existing_tables

def drop_all_tables():
    """Drop all tables (use with caution!)"""
    print("Dropping all tables...")
    Base.metadata.drop_all(bind=engine)
    print("All tables dropped!")

def create_all_tables():
    """Create all tables"""
    print("Creating tables...")
    Base.metadata.create_all(bind=engine)
    print("Tables created successfully!")

def verify_tables():
    """Verify that tables were created"""
    with engine.connect() as conn:
        result = conn.execute(text("SHOW TABLES"))
        tables = [row[0] for row in result]
        print(f"\nFinal tables in database: {tables}")
        
        # Show table structure for verification
        for table in tables:
            print(f"\n--- Structure of {table} ---")
            result = conn.execute(text(f"DESCRIBE {table}"))
            for row in result:
                print(f"  {row[0]}: {row[1]} {'NULL' if row[2] == 'YES' else 'NOT NULL'} {row[3]} {row[4] or ''}")

def main():
    print("=" * 60)
    print("DATABASE TABLE CREATION SCRIPT")
    print("=" * 60)
    
    try:
        # Check existing tables
        print("\n1. Checking existing tables...")
        existing = check_existing_tables()
        
        if existing:
            response = input("\nTables already exist. Drop and recreate? (yes/no): ")
            if response.lower() == 'yes':
                drop_all_tables()
            else:
                print("Skipping table drop. Will try to create missing tables only.")
        
        # Create tables
        print("\n2. Creating tables...")
        create_all_tables()
        
        # Verify
        print("\n3. Verifying tables...")
        verify_tables()
        
        print("\n" + "=" * 60)
        print("SUCCESS! All tables created successfully.")
        print("=" * 60)
        
    except Exception as e:
        print(f"\n❌ ERROR: {e}")
        print("\nFull error details:")
        import traceback
        traceback.print_exc()
        return False
    
    return True

if __name__ == "__main__":
    success = main()
    exit(0 if success else 1)
