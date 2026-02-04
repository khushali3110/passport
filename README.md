📝 Blog Management System (MERN + Passport Auth)

A full-stack Blog Management System built using React, Node.js, Express, MongoDB, and Passport.js.
This project includes secure authentication, protected CRUD operations, and image upload functionality.

🚀 Features
🔐 Authentication (Passport.js)

User Signup & Login

Session-based authentication

Protected routes using verifyAuth

Auto login persistence using cookies

📝 Blog Management (CRUD)

Add new blog with image upload

View all blogs (authenticated users only)

Update existing blog

Delete blog

Blog list auto refresh after actions

🖼 Image Upload

Image upload using multer

Images served as static files

Preview image during update

🔒 Security

Password hashing using bcryptjs

Session handling using express-session

CORS configured for credentials

🛠 Tech Stack
Frontend

React (Vite)

React Hook Form

Axios

React Router DOM

Bootstrap

Backend

Node.js

Express.js

MongoDB + Mongoose

Passport.js (Local Strategy)

Multer (Image Upload)

Express Session

🔑 Authentication Flow (Passport.js)

User logs in using email & password

Passport validates credentials

Session is created and stored in cookie

Axios sends cookie using withCredentials: true

Protected routes use verifyAuth middleware

<img width="847" height="504" alt="image" src="https://github.com/user-attachments/assets/8ed167c0-31c5-4786-84c8-09f339ccb475" />

<img width="960" height="604" alt="image" src="https://github.com/user-attachments/assets/e89412d9-cf21-4014-83f6-d10ce0705df7" />

<img width="1913" height="904" alt="image" src="https://github.com/user-attachments/assets/ef829dfe-6039-4834-9177-d71137251a9e" />
