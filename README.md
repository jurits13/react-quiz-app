# React Quiz App

A quiz application built with **React** and **TypeScript** for the Veebiarenduse praktikandi kodutöö 2026 assignment.

## Live Demo

https://react-quiz-app-juri.netlify.app

## GitHub Repository

https://github.com/jurits13/react-quiz-app


## Project Description

This project is an interactive quiz application that tests the user's knowledge with multiple-choice questions.

### Features

* Multiple quiz questions
* Each question has several answer options
* Questions are shown one at a time
* Immediate feedback after answering
* Final results displayed in a table
* Final score with a message
* Restart quiz functionality
* Responsive layout
* Styled with custom CSS
* End-to-end tests written with Playwright


## Technologies Used

* React
* TypeScript
* Vite
* CSS
* Playwright
* Netlify


## Getting Started

### Clone repository

```bash
git clone https://github.com/jurits13/react-quiz-app.git
cd react-quiz-app
```

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

App will run at:

```
http://localhost:5173
```


## Build for production

```bash
npm run build
```


## Run Playwright tests

```bash
npm run test:e2e
```


## Project Structure

```
react-quiz-app/
├── src/
│   ├── components/
│   ├── data/
│   ├── types/
│   ├── App.tsx
│   ├── main.tsx
│   └── style.css
├── tests/
│   └── quiz.spec.ts
├── index.html
├── package.json
├── tsconfig.json
├── playwright.config.ts
└── README.md
```


## Author

Jüri Tõmbaljuk
