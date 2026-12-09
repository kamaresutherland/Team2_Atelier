# Atelier Backend API

All routes except login and sign up need a login token. Send it in the header:

    Authorization: Bearer <token>

A missing token returns 401. A bad or expired token returns 401 with "Invalid or expired token".
Every route only reads or changes the logged in user's own items and profile.

## Login

| Method | Route | What it does |
|---|---|---|
| POST | /auth/signup | Creates a user |
| POST | /auth/login | Returns a token to use on the other routes |

## Profile

| Method | Route | What it does | Body |
|---|---|---|---|
| GET | /users/me | Returns the logged in user's id, email, name, join date and how many items are in their closet | none |
| PATCH | /users/me | Changes the user's display name, up to 100 characters. Email and password can't be changed here. | `{"name":"Caleb"}` |

## Items

| Method | Route | What it does | Body or query |
|---|---|---|---|
| GET | /items | Lists the user's items | none |
| GET | /items/:id | Returns one item with all its details | none |
| PATCH | /items/:id/details | Edits name, category, color, size or description. Only the fields sent are changed. | JSON, for example `{"category":"Tops"}` |
| PATCH | /items/:id/status | Sets status to clean, worn or dirty. Worn adds 1 to the wear count. | `{"status":"worn"}` |
| POST | /items/:id/wash | Marks an item as washed: clean, wear count back to 0 | none |
| GET | /items/needs-washing | Lists items that are dirty or worn 3 or more times | none |
| GET | /items/search | Finds items whose name contains the text, ignoring case | `?q=shirt` |
| GET | /items/stats | Total items, counts by status and category, and the 3 most worn items | none |
| GET | /items/summary | Total items, counts by status and category, and the most worn item | none |
| DELETE | /items/:id | Deletes an item and its wash tracker records | none |

## Common responses

| Code | Meaning |
|---|---|
| 200 | It worked |
| 400 | The request is missing something or has a bad value. The message says what. |
| 401 | No token, or the token is bad or expired |
| 404 | The item or user does not exist, or the item is not the user's |
| 500 | Something went wrong on the server |

## Quick test

    TOKEN=$(curl -s -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"testpass123"}' | node -pe "JSON.parse(require('fs').readFileSync(0,'utf8')).token")
    curl -s "http://localhost:3000/items/search?q=shirt" -H "Authorization: Bearer $TOKEN"