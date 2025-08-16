# Mini Message Board

A simple message board web application built with Node.js and Express.

## Features

- View all messages
- Add new messages via form
- View individual message details

## Installation

1. Clone the repository
2. Install dependencies: `npm install express ejs dotenv`
3. Create a `.env` file and set your PORT (e.g., `PORT=3000`)
4. Start server: `npm start`
5. Visit `http://localhost:PORT` (or the port you specified)

## Routes

- `GET /` - Main page with all messages
- `GET /new` - New message form
- `POST /new` - Submit new message

## Usage

1. View messages on the main page
2. Click "New Message" to add your own
3. Fill out the form and submit
4. Click "Open" to view message details

Built as part of The Odin Project's NodeJS course.