# MyPortfolio | Node.js, Express REST APIs & MongoDB

Back end of the portfolio application of **Zaloa Fernández Soto**. It exposes REST APIs for contacts,
projects, qualifications (education) and users, stores the data in **MongoDB** with **Mongoose**, and
protects the routes with **JWT** authentication. The React front end from Assignment 1 lives in `client/`.

## Tech stack

- Node.js (ES modules) and Express 4
- MongoDB (Atlas) and Mongoose 8
- JSON Web Tokens (`jsonwebtoken`, `express-jwt`) and salted `scrypt` password hashes
- React 18 + Vite 5 (client), `nodemon` and `concurrently` for development

## Project structure

```
MyPortfolio/
  server.js                 Entry point: connects to MongoDB and starts Express
  config/config.js          Reads the .env file (port, database, JWT secret...)
  server/
    express.js              Express app: middleware, routes, error handling
    models/                 contact, project, qualification and user Mongoose models
    controllers/            One controller per resource + auth.controller.js
    routes/                 One routes file per resource + auth.routes.js
    helpers/                Database error messages
    seed/                   Sample data and the "npm run seed" script
    tests/api-test.js       Automated test of every endpoint ("npm run test:api")
  postman/                  Postman collection with all the requests
  client/                   React portfolio (Assignment 1)
```

## Setup

### 1. Install the dependencies

```bash
npm install            # back end (project root)
cd client
npm install            # front end
cd ..
```

### 2. Create the MongoDB database (MongoDB Atlas)

1. Create a free cluster at https://www.mongodb.com/cloud/atlas.
2. **Database Access:** add a database user (username and password).
3. **Network Access:** allow your IP address (or `0.0.0.0/0` while testing).
4. **Connect → Drivers:** copy the connection string.

### 3. Configure the environment

Copy `.env.example` to `.env` and fill in the values:

```
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-address>/?retryWrites=true&w=majority
DB_NAME=Portfolio
JWT_SECRET=a-long-random-string
CLIENT_ORIGIN=http://localhost:5173
SEED_USER_PASSWORD=Portfolio2026!
```

> A `#` starts a comment in `.env` files, so do not use it inside values.
> If the password of the database user has special characters, URL-encode them (for example `@` becomes `%40`).

### 4. Create the collections with sample data

```bash
npm run seed
```

This creates the `Portfolio` database with the collections `contacts`, `projects`, `qualifications` and
`users` and fills them with sample documents (the sample user is `zaloafernandezsoto@gmail.com` and the
password comes from `SEED_USER_PASSWORD`). Existing documents in those collections are replaced.

## Run the application

**Front end and back end together** (as required by the assignment):

```bash
cd client
npm run dev
```

- React client: http://localhost:5173
- Express server: http://localhost:5000 (`{"message":"Welcome to My Portfolio application."}`)

**Back end only** (from the project root): `npm run dev` (nodemon) or `npm start`.

The client forwards `/api` and `/auth` requests to the server through the Vite proxy.

## REST API

Resources `contacts`, `projects`, `qualifications` and `users` share the same six actions:

| Method | URL                  | Action                  |
| ------ | -------------------- | ----------------------- |
| GET    | `/api/<resource>`     | get all                 |
| GET    | `/api/<resource>/:id` | get by id               |
| POST   | `/api/<resource>`     | add new                 |
| PUT    | `/api/<resource>/:id` | update by id            |
| DELETE | `/api/<resource>/:id` | remove by id            |
| DELETE | `/api/<resource>`     | remove all              |

| Resource         | Fields                                                              |
| ---------------- | ------------------------------------------------------------------- |
| `contacts`       | firstname, lastname, email                                          |
| `projects`       | title, firstname, lastname, email, completion (Date), description   |
| `qualifications` | title, firstname, lastname, email, completion (Date), description   |
| `users`          | name, email, password, created (Date), updated (Date)               |

The password is never stored in plain text: the model saves a salted `scrypt` hash (`hashed_password`
and `salt`), and the API never returns them.

### Authentication (JWT)

| Method | URL             | Description                                                      |
| ------ | --------------- | ---------------------------------------------------------------- |
| POST   | `/auth/signin`  | Body `{ "email", "password" }`. Returns a JWT and sets the `t` cookie |
| GET    | `/auth/signout` | Clears the `t` cookie                                            |

Send the token as `Authorization: Bearer <token>` (the cookie is also accepted).

| Route                                              | Access                                                      |
| -------------------------------------------------- | ----------------------------------------------------------- |
| `POST /api/users` (sign up), `POST /api/contacts`   | Public                                                      |
| `GET /api/projects`, `GET /api/qualifications` (and by id) | Public                                               |
| Every other contacts, projects and qualifications route | Requires a valid token (401 otherwise)                  |
| `GET /api/users`, `GET /api/users/:id`, `DELETE /api/users` | Requires a valid token                              |
| `PUT` and `DELETE /api/users/:id`                   | Requires a valid token and the user can only change their own account (403 otherwise) |

## Testing the API

- **Automated:** with the server running, `npm run test:api` calls all the endpoints (including the
  authentication rules) and prints a PASS / FAIL table. It restores the sample data when it finishes.
- **Postman:** import `postman/MyPortfolio.postman_collection.json` and run the folders in order (0 to 5).
  Folder 1 signs in and stores the token in the `token` variable. The `DELETE all` requests remove every
  document, so run `npm run seed` afterwards to restore the sample data.

## Scripts

| Location | Command            | Description                                                 |
| -------- | ------------------ | ----------------------------------------------------------- |
| root     | `npm start`        | Starts the server with Node                                 |
| root     | `npm run dev`      | Starts the server with nodemon                              |
| root     | `npm run seed`     | Creates the collections and inserts sample data             |
| root     | `npm run test:api` | Tests every endpoint against the running server             |
| client   | `npm run dev`      | Runs Vite and the Express server at the same time           |

## Assignment 3: roles and frontend

- Run `npm install` here and in `client/`, create `.env`, run `npm run seed`, then `npm run dev` inside `client/`.
- Admin: the seed user (password = `SEED_USER_PASSWORD`). Admins can create, edit and delete.
- New accounts get the `user` role (read only).
