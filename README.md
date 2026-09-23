# Mentora — Online-ready MVP

## IMPORTANT: run the site through the Node.js server
Do **not** open `login.html` directly as a `file:///...` page. Login, signup, sessions, admin authentication, and the API require the backend server.

### Windows — easiest way
1. Install Node.js 18+.
2. Double-click `start.bat`.
3. It starts the Mentora server and opens:
   `http://localhost:3000/login.html`

### Command line
```bash
npm start
```
Then open:
`http://localhost:3000/login.html`

## Authentication
- Normal users can sign up and log in through the same login page.
- The Super Admin uses the same login form; there is no Admin Panel link on the public login page.
- Admin credentials are validated by the backend, not by the public page.

## Production deployment
Run the Node.js application on a Node-compatible host and set the start command to:
```bash
npm start
```
The application listens on `PORT` when provided by the host, otherwise port `3000`.
