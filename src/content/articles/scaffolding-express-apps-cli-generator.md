## The Problem

Every new Express project starts the same way: install packages, set up folder structure, configure middleware, connect a database, write CRUD routes. This repetition costs time and introduces inconsistencies across projects.

## The Solution

I built a CLI tool that asks developers questions about their project needs and generates a complete, production-ready Express application. It's like create-react-app but for Express backends.

- **Interactive Prompts**: Inquirer.js handles the question flow with dynamic follow-ups
- **Template Engine**: EJS templates with conditional blocks for optional features
- **Dependency Resolution**: Automatically determines compatible package versions
- **Git Integration**: Initializes a Git repo with a meaningful .gitignore

## What It Generates

The tool scaffolds projects with JWT authentication, rate limiting, request validation using Joi, error handling middleware, MongoDB or PostgreSQL setup via environment variables, and a test suite with Jest and Supertest. Users can choose between CommonJS and ES modules.

## Developer Experience

The CLI includes a spinner for long operations, color-coded output with chalk, and the option to install dependencies automatically. An interactive preview mode lets developers see what will be generated before committing to disk.
