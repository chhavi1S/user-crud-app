User CRUD App

A simple User Management CRUD application built using React + TypeScript + MUI + React Hook Form + Yup + JSON Server.

Features Implemented
Add User
List user
Edit User
Delete User

Form Validation using Yup

Responsive UI using MUI

Floating label fix using Controller

JSON Server as mock backend

Tech Stack

React

TypeScript

Material UI (MUI)

React Hook Form

Yup (Schema Validation)

JSON Server (Mock API)

Project Setup Steps
1️--Create React + TypeScript App
npm create vite@latest user-crud-app


Selected:

React

TypeScript

2️--Install Required Dependencies
npm install
npm install @mui/material @emotion/react @emotion/styled
npm install react-hook-form
npm install yup
npm install @hookform/resolvers
npm install axios
npm install json-server --save-dev

3️-- Setup JSON Server

Created db.json in root folder:

{
  "users": []
}


Added script in package.json:

"server": "json-server --watch db.json --port 3000"




API URL:

http://localhost:3000/users


4-- Implemented Form

Used React Hook Form

Integrated Yup validation

Used MUI TextField

Used Controller to fix floating label issue

Added Add / Update functionality

5-- Implemented User List

Displayed users using MUI Paper

Added Edit button

Added Delete button

Styled using MUI Stack and Typography

8-- Fixed Common Issues

TypeScript type errors

Label overlapping issue (Solved using Controller)

JSON server connection error

Proper defaultValues setup

9-- How to Run Project

Start Frontend
npm run dev
http://localhost:5174/

For API
http://localhost:3000/users

Expected Output


Modern UI with MUI

Working Add / Edit / Delete

Data stored in JSON Server



