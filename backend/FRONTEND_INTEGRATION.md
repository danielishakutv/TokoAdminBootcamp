# API Integration Guide for Frontend

## Base URL Configuration

```typescript
// src/config/api.ts
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
```

## API Endpoints Summary

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/testing` | Test endpoint |

### Admin Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/overview` | Get dashboard statistics and course data |
| GET | `/admin/students` | Get all students with enrolled courses |

### Courses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/courses/` | Get all courses |
| GET | `/courses/{course_id}` | Get single course |
| POST | `/courses/` | Create new course (multipart/form-data) |
| PUT | `/courses/{course_id}` | Update course (multipart/form-data) |
| DELETE | `/courses/{course_id}` | Delete course |

### Assignments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/assignments/` | Get all assignments |
| GET | `/assignments/courses` | Get courses for dropdown |
| GET | `/assignments/submissions` | Get all submissions |
| POST | `/assignments/?course_id={id}&title={title}&instructions={text}` | Create assignment |
| PUT | `/assignments/grade/{submission_id}` | Grade submission |

### Certificates
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/certificates/` | Get all certificates |
| GET | `/certificates/courses` | Get all courses |
| POST | `/certificates/upload` | Upload certificate (multipart/form-data) |

---

## TypeScript Types & Interfaces

```typescript
// src/types/api.ts

export interface Student {
  id: number;
  name: string;
  email: string;
  courses: string[];
  status: 'active' | 'completed' | 'inactive';
}

export interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  type: 'free' | 'paid';
  price?: string;
  image?: string;
  modules?: Module[];
}

export interface Module {
  id: number;
  title: string;
  submodules?: Submodule[];
}

export interface Submodule {
  id: number;
  title: string;
  content: string;
}

export interface Assignment {
  id: number;
  course_id: number;
  title: string;
  instructions: string;
}

export interface Submission {
  id: number;
  assignment_id: number;
  user_id: number;
  submission_text: string;
  grade?: number;
  feedback?: string;
}

export interface Certificate {
  id: number;
  course_id: number;
  course_name: string;
  url: string;
  uploaded_at: string;
}

export interface DashboardStats {
  total_students: number;
  total_enrollments: number;
  total_courses: number;
  free_courses: number;
  paid_courses: number;
}

export interface CourseWithStudents extends Course {
  total_students: number;
  students: {
    id: number;
    name: string;
    email: string;
  }[];
}

export interface DashboardOverview {
  stats: DashboardStats;
  courses: CourseWithStudents[];
}
```

---

## API Service Functions

```typescript
// src/services/api.ts
import { API_BASE_URL } from '@/config/api';
import type {
  Student,
  Course,
  Assignment,
  Certificate,
  DashboardOverview,
  Submission,
} from '@/types/api';

// Helper function for error handling
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'An error occurred' }));
    throw new Error(error.detail || 'Request failed');
  }
  return response.json();
}

// Dashboard
export const getDashboardOverview = async (): Promise<DashboardOverview> => {
  const response = await fetch(`${API_BASE_URL}/admin/overview`);
  return handleResponse<DashboardOverview>(response);
};

// Students
export const getAllStudents = async (): Promise<{ students: Student[] }> => {
  const response = await fetch(`${API_BASE_URL}/admin/students`);
  return handleResponse(response);
};

// Courses
export const getAllCourses = async (): Promise<Course[]> => {
  const response = await fetch(`${API_BASE_URL}/courses/`);
  return handleResponse<Course[]>(response);
};

export const getCourse = async (courseId: number): Promise<Course> => {
  const response = await fetch(`${API_BASE_URL}/courses/${courseId}`);
  return handleResponse<Course>(response);
};

export const createCourse = async (formData: FormData): Promise<Course> => {
  const response = await fetch(`${API_BASE_URL}/courses/`, {
    method: 'POST',
    body: formData,
  });
  return handleResponse<Course>(response);
};

export const updateCourse = async (courseId: number, formData: FormData): Promise<Course> => {
  const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
    method: 'PUT',
    body: formData,
  });
  return handleResponse<Course>(response);
};

export const deleteCourse = async (courseId: number): Promise<{ message: string }> => {
  const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};

// Assignments
export const getAllAssignments = async (): Promise<{ assignments: Assignment[] }> => {
  const response = await fetch(`${API_BASE_URL}/assignments/`);
  return handleResponse(response);
};

export const getAssignmentCourses = async (): Promise<{ courses: { id: number; title: string }[] }> => {
  const response = await fetch(`${API_BASE_URL}/assignments/courses`);
  return handleResponse(response);
};

export const getSubmissions = async (): Promise<{ submissions: Submission[] }> => {
  const response = await fetch(`${API_BASE_URL}/assignments/submissions`);
  return handleResponse(response);
};

export const createAssignment = async (
  courseId: number,
  title: string,
  instructions: string
): Promise<Assignment> => {
  const response = await fetch(
    `${API_BASE_URL}/assignments/?course_id=${courseId}&title=${encodeURIComponent(title)}&instructions=${encodeURIComponent(instructions)}`,
    { method: 'POST' }
  );
  return handleResponse<Assignment>(response);
};

export const gradeSubmission = async (
  submissionId: number,
  grade: number,
  feedback: string
): Promise<Submission> => {
  const response = await fetch(
    `${API_BASE_URL}/assignments/grade/${submissionId}?grade=${grade}&feedback=${encodeURIComponent(feedback)}`,
    { method: 'PUT' }
  );
  return handleResponse<Submission>(response);
};

// Certificates
export const getAllCertificates = async (): Promise<Certificate[]> => {
  const response = await fetch(`${API_BASE_URL}/certificates/`);
  return handleResponse<Certificate[]>(response);
};

export const getCertificateCourses = async (): Promise<Course[]> => {
  const response = await fetch(`${API_BASE_URL}/certificates/courses`);
  return handleResponse<Course[]>(response);
};

export const uploadCertificate = async (
  courseId: number,
  file: File
): Promise<Certificate> => {
  const formData = new FormData();
  formData.append('course_id', courseId.toString());
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/certificates/upload`, {
    method: 'POST',
    body: formData,
  });
  return handleResponse<Certificate>(response);
};
```

---

## React Hook Examples

```typescript
// src/hooks/useStudents.ts
import { useQuery } from '@tanstack/react-query';
import { getAllStudents } from '@/services/api';

export const useStudents = () => {
  return useQuery({
    queryKey: ['students'],
    queryFn: getAllStudents,
  });
};

// src/hooks/useCourses.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAllCourses, createCourse, updateCourse, deleteCourse } from '@/services/api';

export const useCourses = () => {
  return useQuery({
    queryKey: ['courses'],
    queryFn: getAllCourses,
  });
};

export const useCreateCourse = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createCourse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
};

export const useUpdateCourse = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, formData }: { id: number; formData: FormData }) => 
      updateCourse(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
};

export const useDeleteCourse = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: deleteCourse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
};

// src/hooks/useDashboard.ts
import { useQuery } from '@tanstack/react-query';
import { getDashboardOverview } from '@/services/api';

export const useDashboard = () => {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: getDashboardOverview,
  });
};
```

---

## Usage Examples in Components

### Dashboard Component
```tsx
// src/pages/Dashboard.tsx
import { useDashboard } from '@/hooks/useDashboard';

export default function Dashboard() {
  const { data, isLoading, error } = useDashboard();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="stats">
        <div>Total Students: {data?.stats.total_students}</div>
        <div>Total Courses: {data?.stats.total_courses}</div>
        <div>Free Courses: {data?.stats.free_courses}</div>
        <div>Paid Courses: {data?.stats.paid_courses}</div>
      </div>
      
      <div className="courses">
        {data?.courses.map((course) => (
          <div key={course.id}>
            <h3>{course.title}</h3>
            <p>Students enrolled: {course.total_students}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Students Component
```tsx
// src/pages/Students.tsx
import { useStudents } from '@/hooks/useStudents';

export default function Students() {
  const { data, isLoading } = useStudents();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Students</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Courses</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data?.students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.courses.join(', ')}</td>
              <td>{student.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

### Create Course Form
```tsx
// src/components/CreateCourseForm.tsx
import { useCreateCourse } from '@/hooks/useCourses';
import { useState } from 'react';

export default function CreateCourseForm() {
  const createMutation = useCreateCourse();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '',
    type: 'free' as 'free' | 'paid',
    price: '',
  });
  const [image, setImage] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('duration', formData.duration);
    data.append('type', formData.type);
    if (formData.price) data.append('price', formData.price);
    if (image) data.append('image', image);

    createMutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        required
      />
      <textarea
        placeholder="Description"
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Duration"
        value={formData.duration}
        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
        required
      />
      <select
        value={formData.type}
        onChange={(e) => setFormData({ ...formData, type: e.target.value as 'free' | 'paid' })}
      >
        <option value="free">Free</option>
        <option value="paid">Paid</option>
      </select>
      {formData.type === 'paid' && (
        <input
          type="text"
          placeholder="Price"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
        />
      )}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files?.[0] || null)}
      />
      <button type="submit" disabled={createMutation.isPending}>
        {createMutation.isPending ? 'Creating...' : 'Create Course'}
      </button>
    </form>
  );
}
```

---

## Environment Setup

Create `.env` in your frontend project:

```env
# Development
VITE_API_BASE_URL=http://localhost:8000

# Production (update after deployment)
# VITE_API_BASE_URL=https://api.yourdomain.com
```

---

## Install Required Dependencies

```bash
cd bootcamp-conduit
npm install @tanstack/react-query axios
```

---

## Quick Reference

**Production API URL**: `https://api.yourdomain.com`
**Interactive Docs**: `https://api.yourdomain.com/docs`
**Alternative Docs**: `https://api.yourdomain.com/redoc`

Remember to update CORS settings in `backend/main.py` after deployment!
