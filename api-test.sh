#!/bin/bash

BASE_URL="http://localhost:3000/api"

echo "=== TeenUp API Test ==="
echo ""

echo "1. Health Check"
curl -s http://localhost:3000/health | jq .
echo ""

echo "2. Create Parent"
PARENT=$(curl -s -X POST "$BASE_URL/parents" \
  -H "Content-Type: application/json" \
  -d '{"name": "Phạm Văn Test", "phone": "0888777666", "email": "pham.test@email.com"}')
echo $PARENT | jq .
PARENT_ID=$(echo $PARENT | jq -r '._id')
echo "Parent ID: $PARENT_ID"
echo ""

echo "3. Get All Parents"
curl -s "$BASE_URL/parents" | jq .
echo ""

echo "4. Create Student"
STUDENT=$(curl -s -X POST "$BASE_URL/students" \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Phạm Học Sinh\", \"dob\": \"2014-05-20\", \"gender\": \"male\", \"current_grade\": 5, \"parent_id\": \"$PARENT_ID\"}")
echo $STUDENT | jq .
STUDENT_ID=$(echo $STUDENT | jq -r '._id')
echo "Student ID: $STUDENT_ID"
echo ""

echo "5. Get Student (with Parent info)"
curl -s "$BASE_URL/students/$STUDENT_ID" | jq .
echo ""

echo "6. Create Class"
CLASS=$(curl -s -X POST "$BASE_URL/classes" \
  -H "Content-Type: application/json" \
  -d '{"name": "Lập Trình Python", "subject": "Programming", "day_of_week": "saturday", "time_slot": "14:00-16:00", "teacher_name": "Thầy Phong", "max_students": 10}')
echo $CLASS | jq .
CLASS_ID=$(echo $CLASS | jq -r '._id')
echo "Class ID: $CLASS_ID"
echo ""

echo "7. Get Classes on Saturday"
curl -s "$BASE_URL/classes?day=saturday" | jq .
echo ""

echo "8. Register Student to Class"
curl -s -X POST "$BASE_URL/classes/$CLASS_ID/register" \
  -H "Content-Type: application/json" \
  -d "{\"student_id\": \"$STUDENT_ID\"}" | jq .
echo ""

echo "9. Try duplicate registration (should fail)"
curl -s -X POST "$BASE_URL/classes/$CLASS_ID/register" \
  -H "Content-Type: application/json" \
  -d "{\"student_id\": \"$STUDENT_ID\"}" | jq .
echo ""

echo "10. Create Subscription"
SUBSCRIPTION=$(curl -s -X POST "$BASE_URL/subscriptions" \
  -H "Content-Type: application/json" \
  -d "{\"student_id\": \"$STUDENT_ID\", \"package_name\": \"Gói 1 tháng - Python\", \"start_date\": \"2024-01-01\", \"end_date\": \"2024-01-31\", \"total_sessions\": 8}")
echo $SUBSCRIPTION | jq .
SUB_ID=$(echo $SUBSCRIPTION | jq -r '._id')
echo "Subscription ID: $SUB_ID"
echo ""

echo "11. Get Subscription Status"
curl -s "$BASE_URL/subscriptions/$SUB_ID" | jq .
echo ""

echo "12. Use 1 Session"
curl -s -X PATCH "$BASE_URL/subscriptions/$SUB_ID/use" | jq .
echo ""

echo "13. Subscription Status After Using"
curl -s "$BASE_URL/subscriptions/$SUB_ID" | jq .
echo ""

echo "=== Test Complete ==="
