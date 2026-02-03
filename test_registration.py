#!/usr/bin/env python
"""
Test the registration endpoint directly
Run this from the backend directory: python test_registration.py
"""

import requests
import json

BASE_URL = "http://127.0.0.1:8000/api"

# Test data
test_user = {
    "username": "testuser123",
    "email": "test@example.com",
    "password": "TestPassword123!",
    "first_name": "Test",
    "last_name": "User"
}

print("=" * 60)
print("TESTING REGISTRATION ENDPOINT")
print("=" * 60)
print(f"\nTest URL: {BASE_URL}/users/register/")
print(f"Test Data: {json.dumps(test_user, indent=2)}")
print("\n" + "-" * 60)

try:
    response = requests.post(
        f"{BASE_URL}/users/register/",
        json=test_user,
        headers={"Content-Type": "application/json"}
    )

    print(f"\nStatus Code: {response.status_code}")
    print(f"Response Headers: {dict(response.headers)}")
    print(f"\nResponse Body:")
    print(json.dumps(response.json(), indent=2))

    if response.status_code == 201:
        print("\n✅ REGISTRATION SUCCESSFUL!")
    else:
        print("\n❌ REGISTRATION FAILED!")
        print("Error details above ↑")

except requests.exceptions.ConnectionError:
    print("\n❌ CONNECTION ERROR!")
    print("Django server is NOT running on http://127.0.0.1:8000")
    print("\nStart Django with: python manage.py runserver")
except Exception as e:
    print(f"\n❌ ERROR: {str(e)}")

print("\n" + "=" * 60)
