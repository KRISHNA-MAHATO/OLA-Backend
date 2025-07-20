# `/user/register` Endpoint Documentation

## Description
The `/user/register` endpoint allows a new user to register an account in the system. It expects user details in the request body and returns a JWT token along with the created user object upon successful registration.

## Endpoint
```
POST /user/register
```

## Request Body
The endpoint expects a JSON object with the following structure:

```
{
  "fullname": {
    "firstname": "<string, required, min 3 chars>",
    "lastname": "<string, optional, min 3 chars>"
  },
  "email": "<string, required, valid email>",
  "password": "<string, required, min 6 chars>"
}
```

### Example
```
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "password123"
}
```

## Responses

### Success
- **Status Code:** `201 Created`
- **Body:**
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "60f7c2b5e1b1c8a1b8e4d123",
      "fullname": {
        "firstname": "John",
        "lastname": "Doe"
      },
      "email": "john.doe@example.com"
      // ...other user fields
    }
  }
  ```

#### Example Response
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2MGY3YzJiNWUxYjFjOGExYjhlNGQxMjMiLCJpYXQiOjE2MjY4MzYwMDAsImV4cCI6MTYyNjkyMjQwMH0.abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567",
  "user": {
    "_id": "60f7c2b5e1b1c8a1b8e4d123",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com"
  }
}
```

### Error Responses
- **400 Bad Request**
  - Validation errors (missing/invalid fields)
  - User already exists
  - **Body:**
    ```json
    { "errors": [ { "msg": "<error message>" } ] }
    ```
    or
    ```json
    { "message": "user already exist" }
    ```

- **Other Errors**
  - Standard error response format as per API design.

## Notes
- The `firstname` field is required and must be at least 3 characters long.
- The `lastname` field is optional but, if provided, must be at least 3 characters long.
- The `email` must be a valid email address and unique.
- The `password` must be at least 6 characters long.
- On success, a JWT token is returned for authentication in subsequent requests.
