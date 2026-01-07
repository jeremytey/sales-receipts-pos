# Sales Receipts POS

A point-of-sale application for recording and managing sales receipts. Built with React and IndexedDB to demonstrate modern frontend development patterns including component composition, client-side routing, and browser-based data persistence.

## Overview

This application simulates a merchant point-of-sale system where users can select items for purchase, generate receipts, and view historical sales data. All receipt data is stored locally using the browser's IndexedDB API.

## Features

- Select items from a predefined inventory to build a purchase receipt
- Real-time total calculation as items are added
- Checkout functionality to save completed receipts
- View all saved receipts with timestamps
- Individual receipt detail view
- Clear all receipts from the database
- Daily sales aggregation across all receipts

## Tech Stack

- React 18
- React Router v6
- IndexedDB (native browser API)
- Vite (build tool)


## Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/sales-receipts-pos.git

# Navigate to project directory
cd sales-receipts-pos

# Install dependencies
npm install

# Start development server
npm run dev
```

## Learning Goals

This project was built to practice:

- React component architecture and state management
- React Router for client-side navigation
- useEffect for side effects and data fetching
- Working with asynchronous browser APIs
- Separation of concerns (UI logic vs data logic)
- Form handling and controlled inputs
