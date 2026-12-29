# Assignment 5 – Student Records REST API with MongoDB

## Setup
1. Start local MongoDB or create a MongoDB Atlas cluster.
2. Copy `.env.example` to `.env`.
3. Set `MONGODB_URI` in `.env` to your connection string.
4. Install and start:
```bash
npm install
npm start
```
Server: `http://localhost:5005`

## Routes
| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Create student (201) |
| GET | `/students` | Get all students |
| GET | `/students?minAge=20` | Get students age 20 or above |
| GET | `/students/:id` | Get student by ID |
| PUT | `/students/:id` | Update student using `$set` |
| DELETE | `/students/:id` | Delete student |

## Example POST body
```json
{
  "name": "Aman Sharma",
  "email": "aman@example.com",
  "age": 20,
  "course": "CSE"
}
```
Email must be unique. Age must be at least 18. Use the MongoDB `_id` returned in the response for ID-based routes.

## GitHub
`.env` and `node_modules` are excluded by `.gitignore`. Never commit your real database URI.
