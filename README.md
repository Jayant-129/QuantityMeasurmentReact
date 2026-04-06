# Quantity Measurement - React Frontend

A premium React frontend for the Quantity Measurement Spring Boot application. Built with React 18 + Vite, featuring a modern dark-mode UI with glassmorphism design.

## Features

- **Conversion** — Convert between units of Length, Weight, Temperature, and Volume
- **Comparison** — Compare two quantities to check equality  
- **Arithmetic** — Add, Subtract, and Divide quantities across different units
- **History** — View past operations from the Spring Boot backend
- **Responsive** — Fully responsive design for mobile and desktop

## Tech Stack

- **React 18** with functional components and hooks
- **Vite** for fast development and optimized builds
- **Vanilla CSS** with CSS custom properties and glassmorphism
- **Spring Boot API** integration (proxied via Vite)

## Getting Started

### Prerequisites

- Node.js 18+
- Spring Boot backend running on `http://localhost:8080`

### Installation

```bash
npm install
npm run dev
```

The app will start on `http://localhost:3001` with API requests proxied to `http://localhost:8080`.

### Build for Production

```bash
npm run build
npm run preview
```

## API Endpoints

The frontend connects to the Spring Boot backend at `/api/v1/quantities`:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/convert` | POST | Convert quantity to target unit |
| `/compare` | POST | Compare two quantities |
| `/add` | POST | Add two quantities |
| `/subtract` | POST | Subtract two quantities |
| `/divide` | POST | Divide two quantities |
| `/history/operation/{op}` | GET | Get operation history |
| `/history/type/{type}` | GET | Get history by measurement type |
| `/count/{operation}` | GET | Get operation count |
| `/history/errored` | GET | Get errored operations |

## Project Structure

```
src/
├── main.jsx              # React entry point
├── App.jsx               # Root component with state management
├── index.css             # Premium design system
├── components/
│   ├── Header.jsx        # App header with history toggle
│   ├── HistoryPanel.jsx  # Sliding history sidebar
│   ├── TypeSelector.jsx  # Measurement type card selector
│   ├── ActionSelector.jsx# Action toggle bar
│   ├── InputSection.jsx  # Dual input cards with units
│   ├── ResultCard.jsx    # Result display with animation
│   └── ErrorCard.jsx     # Error message display
└── services/
    └── api.js            # API service layer
```

## Author

developer
