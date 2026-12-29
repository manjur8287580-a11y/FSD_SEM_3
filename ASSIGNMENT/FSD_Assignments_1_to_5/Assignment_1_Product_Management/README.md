# Assignment 1 – Product Management REST API

Run:
```bash
npm install
npm start
```
Base URL: `http://localhost:3001`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/products` | List all products |
| GET | `/products/:id` | Get one product |
| POST | `/products` | Add product |
| PUT | `/products/:id` | Update product |
| DELETE | `/products/:id` | Delete product |
| GET | `/products/category/:category` | Filter by category |

POST/PUT JSON example:
```json
{ "name": "Mouse", "category": "Electronics", "price": 700, "quantity": 15 }
```
Data is stored in an in-memory array and resets when the server restarts.
