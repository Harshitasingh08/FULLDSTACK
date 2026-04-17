#!/bin/zsh

echo "=== CUlex Test Ads Seeder ==="

TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login -H 'Content-Type: application/json' -d '{\"email\":\"test@example.com\",\"password\":\"password123\"}' | grep -o '"token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo "❌ Login failed. Check backend/login."
  exit 1
fi

echo "✅ Logged in with token: ${TOKEN:0:20}..."

# Seed mock ads from mockAds.js data
ADS='[
  {"name":"iPhone 15 Pro","description":"Like new, full box, warranty till 2026","address":"Campus Hostel A, Room 305","phoneNumber":"+91 98765 43210"},
  {"name":"Gaming Laptop RTX 4060","description":"16GB RAM, 1TB SSD, excellent condition","address":"Library Block B","phoneNumber":"+91 87654 32109"},
  {"name":"Textbooks Semester 4","description":"All core subjects, barely used","address":"Student Canteen Area","phoneNumber":"+91 76543 21098"},
  {"name":"Mountain Bike","description":"Good condition, perfect for campus","address":"Sports Complex Parking","phoneNumber":"+91 65432 10987"},
  {"name":"AirPods Pro 2","description":"Original, noise cancellation working perfectly","address":"Lecture Hall 3","phoneNumber":"+91 54321 09876"}
]'

echo "$ADS" | jq -c '.[]' | while read ad; do
  echo "Posting ad: $(echo $ad | jq -r .name)"
  RESPONSE=$(curl -s -X POST http://localhost:8080/api/ads -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' -d "$ad")
  echo "✅ $(echo $RESPONSE | jq -r .id)"
done

echo "🎉 Test ads seeded! Refresh dashboard at http://localhost:5173"

