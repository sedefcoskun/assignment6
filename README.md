# Assignment 6 – Post Dashboard

## Overview
This project is a simple Post Dashboard built with React.  
It demonstrates handling real-world asynchronous behavior using basic React hooks.

The application fetches post data from a public mock API and displays it with loading, error, and empty states.

## Project Structure
- src/api/postsApi.js  
  Handles data fetching using the Fetch API.

- src/reducer/postsReducer.js  
  Manages asynchronous state (loading, success, error) using useReducer.

- src/components  
  - Post.jsx: Displays a single post  
  - PostList.jsx: Renders a list of posts  
  - FilterForm.jsx: Controlled input for filtering posts by title

- src/App.jsx  
  Orchestrates data fetching, state management, and rendering logic.

## Features
- Fetches posts asynchronously on initial mount
- Manages async state with useReducer
- Displays loading, error, and empty states
- Filters posts by title using a controlled input
- Uses derived state for filtering (no extra state storage)

## Data Source
Post data is fetched from **JSONPlaceholder**, a public mock REST API commonly used for educational and development purposes.

## Challenges
- Understanding the separation between side effects (useEffect) and state management (useReducer)
- Handling async cleanup correctly to avoid memory leaks
- Keeping filtered data as derived state instead of storing it

## Technologies Used
- React (Functional Components)
- Vite
- JavaScript
- Fetch API
