# API Endpoints Documentation

Base URL (after deployment): `https://api.yourdomain.com`

## Authentication Endpoints

### POST `/auth/testing`
**Description**: Test endpoint to verify API is working  
**Request**: None  
**Response**: Prints "hello" to console

---

## Admin Overview Endpoints

### GET `/admin/overview`
**Description**: Get admin dashboard overview with statistics  
**Response**:
```json
{
  "stats": {
    "total_students": 150,
    "total_enrollments": 200,
    "total_courses": 15,
    "free_courses": 10,
    "paid_courses": 5
  },
  "courses": [
    {
      "id": 1,
      "title": "Course Title",
      "type": "free|paid",
      "price": "0.00",
      "total_students": 25,
      "students": [
        {
          "id": 1,
          "name": "Student Name",
          "email": "student@email.com"
        }
      ]
    }
  ]
}
```

---

## Students Endpoints

### GET `/admin/students`
**Description**: Get all students with their enrolled courses  
**Response**:
```json
{
  "students": [
    {
      "id": 1,
      "name": "Student Name",
      "email": "student@email.com",
      "courses": ["Course 1", "Course 2"],
      "status": "active|completed|inactive"
    }
  ]
}
```

---

## Courses Endpoints

### GET `/courses/`
**Description**: Get all courses  
**Response**: List of courses
```json
[
  {
    "id": 1,
    "title": "Course Title",
    "description": "Course description",
    "duration": "4 weeks",
    "type": "free|paid",
    "price": "99.99",
    "image": "https://cloudinary.com/...",
    "modules": [...]
  }
]
```

### GET `/courses/{course_id}`
**Description**: Get single course by ID  
**Parameters**:
- `course_id` (path): Course ID  
**Response**: Single course object

### POST `/courses/`
**Description**: Create new course (with file upload)  
**Request** (multipart/form-data):
- `title`: string (required)
- `description`: string (required)
- `duration`: string (required)
- `type`: "free" | "paid" (required)
- `price`: string (optional)
- `modules`: JSON string (optional)
- `image`: file (optional)

**Response**: Created course object

### PUT `/courses/{course_id}`
**Description**: Update existing course  
**Parameters**: Same as POST `/courses/`  
**Response**: Updated course object

### DELETE `/courses/{course_id}`
**Description**: Delete a course  
**Parameters**:
- `course_id` (path): Course ID  
**Response**: 
```json
{
  "message": "Course deleted successfully"
}
```

---

## Assignments Endpoints

### GET `/assignments/`
**Description**: Fetch all assignments  
**Response**:
```json
{
  "assignments": [
    {
      "id": 1,
      "course_id": 1,
      "title": "Assignment Title",
      "instructions": "Assignment instructions"
    }
  ]
}
```

### GET `/assignments/courses`
**Description**: Get all courses for assignment dropdown  
**Response**:
```json
{
  "courses": [
    {
      "id": 1,
      "title": "Course Title"
    }
  ]
}
```

### GET `/assignments/submissions`
**Description**: Get all assignment submissions  
**Response**:
```json
{
  "submissions": [
    {
      "id": 1,
      "assignment_id": 1,
      "user_id": 1,
      "submission_text": "...",
      "grade": null,
      "feedback": null
    }
  ]
}
```

### POST `/assignments/`
**Description**: Create new assignment  
**Query Parameters**:
- `course_id`: integer (required)
- `title`: string (required)
- `instructions`: string (required)

**Response**: Created assignment object

### PUT `/assignments/grade/{submission_id}`
**Description**: Grade a student submission  
**Parameters**:
- `submission_id` (path): Submission ID
- Query params: grade, feedback

**Response**: Updated submission object

---

## Certificates Endpoints

### GET `/certificates/`
**Description**: Get all certificates  
**Response**: List of certificate objects

### GET `/certificates/courses`
**Description**: Get all courses (for certificate generation)  
**Response**: List of courses

### POST `/certificates/upload`
**Description**: Upload certificate for a course  
**Request** (multipart/form-data):
- `course_id`: integer (required)
- `file`: file (required)

**Response**:
```json
{
  "id": 1,
  "course_id": 1,
  "course_name": "Course Title",
  "url": "https://cloudinary.com/...",
  "uploaded_at": "2025-10-22T10:00:00"
}
```

---

## Announcements Endpoints
(Currently commented out, uncomment in `routes/announcement.py` to enable)

### POST `/announcements/`
Create new announcement

### GET `/announcements/`
Get all announcements (ordered by date desc)

### GET `/announcements/{id}`
Get single announcement

### PUT `/announcements/{id}`
Update announcement

### DELETE `/announcements/{id}`
Delete announcement

---

## Integration with Frontend

### Environment Variables for Frontend

Create `.env` file in `bootcamp-conduit`:

```env
VITE_API_BASE_URL=https://api.yourdomain.com
```

### Example Usage in React/TypeScript:

```typescript
// src/config/api.ts
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

// Example API calls
export const fetchStudents = async () => {
  const response = await fetch(`${API_BASE_URL}/admin/students`);
  return response.json();
};

export const fetchCourses = async () => {
  const response = await fetch(`${API_BASE_URL}/courses/`);
  return response.json();
};

export const createCourse = async (formData: FormData) => {
  const response = await fetch(`${API_BASE_URL}/courses/`, {
    method: 'POST',
    body: formData,
  });
  return response.json();
};
```

---

## CORS Configuration

The backend currently allows these origins:
- `http://localhost:5173` (development)
- `http://localhost:8080`
- `http://localhost:8081`

**After deployment**, add your production frontend URL to `main.py`:

```python
origins = [
    "https://yourdomain.com",
    "https://www.yourdomain.com",
    "http://localhost:5173",
    # ... other origins
]
```

---

## Interactive API Documentation

FastAPI automatically generates interactive documentation:

- **Swagger UI**: `https://api.yourdomain.com/docs`
- **ReDoc**: `https://api.yourdomain.com/redoc`

These provide:
- Complete endpoint documentation
- Request/response schemas
- Try-it-out functionality
- Schema examples

---

## Testing Endpoints

### Using cURL:

```bash
# Test API is running
curl https://api.yourdomain.com/auth/testing

# Get all students
curl https://api.yourdomain.com/admin/students

# Get all courses
curl https://api.yourdomain.com/courses/

# Create a course (with file upload)
curl -X POST https://api.yourdomain.com/courses/ \
  -F "title=New Course" \
  -F "description=Course description" \
  -F "duration=4 weeks" \
  -F "type=free" \
  -F "image=@/path/to/image.jpg"
```

### Using JavaScript (Frontend):

```javascript
// Fetch students
const students = await fetch('https://api.yourdomain.com/admin/students')
  .then(res => res.json());

// Fetch courses
const courses = await fetch('https://api.yourdomain.com/courses/')
  .then(res => res.json());

// Create assignment
const newAssignment = await fetch('https://api.yourdomain.com/assignments/?course_id=1&title=Test&instructions=Do this', {
  method: 'POST'
}).then(res => res.json());
```

---

## Error Handling

All endpoints return appropriate HTTP status codes:

- `200`: Success
- `201`: Created
- `400`: Bad Request
- `404`: Not Found
- `500`: Internal Server Error

Error response format:
```json
{
  "detail": "Error message here"
}
```
