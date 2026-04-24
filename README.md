# Product API

A simple REST API built with Node.js and Express for managing product data.

## Installation

```bash
npm install
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /api/products        | Get all products |
| GET    | /api/products/{id}   | Get product by ID |
| POST   | /api/products       | Add new product |
| PUT    | /api/products/{id}    | Update product |
| DELETE | /api/products/{id}   | Delete product |

## Sample Request

```json
{
  "product": "Keyboard",
  "price": 50
}
```

## Tech Stack

- Node.js
- Express
- Nodemon
