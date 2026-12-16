# WabiSkills 9th Round - No_6

## Project Description
This project is a simple backend web server built with Node.js and Express.js. It demonstrates how to configure an Express application, extract incoming JSON data, and handle basic `GET` and `POST` HTTP routes.

## Project Setup
1. Clone or download this repository, then open the project folder in your terminal.
2. Install the required dependencies:
   npm install

## Running the Server
Start the Express server with:
node server.js

The server will start locally on port `3000` (`http://localhost:3000`).

## API Endpoints
- **`GET /`**
  - **Description:** Returns a welcome message.
  - **Response:** `Welcome to Wabiskills 9th Round! Looking Forward To See You!`
- **`POST /register`**
  - **Description:** Accepts user registration details (`fullName`, `email`, and `course`) in JSON format, logs them to the console, and confirms registration.
  - **Request Body Example:**
    {
      "fullName": "Sinai Eve",
      "email": "sinai.woiny16@gmail.com",
      "course": "Full-Stack Web Development"
    }
  - **Response:** `Registration Complete!`

## Testing the Endpoints
- Open `http://localhost:3000/` in your browser or Postman to test the `GET` route.
- Send a `POST` request to `http://localhost:3000/register` using Postman, Thunder Client, or `curl` with a JSON body containing `fullName`, `email`, and `course`.