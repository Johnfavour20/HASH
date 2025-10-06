
# HASH - AI-Powered Fraud Detection

![HASH Banner](https://img.shields.io/badge/HASH-Fraud_Detection-blue?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTIgMjJzOC00IDgtMTBWNUw4IDIgNCA1djdjMCA2IDggMTAgOCAxMHoiIHN0cm9rZS1kYXNoYXJyYXk9IjMgMyIgLz48cGF0aCBkPSJtOSAxMiAyIDIgNC00IiAvPjwvc3ZnPg==)

An application to instantly verify receipts and crypto wallets to detect fraud, inspired by the concept of a 'Google for Fraud Detection' for the Nigerian market.

---

## Table of Contents

- [About The Project](#about-the-project)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation & Setup](#installation--setup)
- [Environment Variables](#environment-variables)
- [Core Logic: Gemini Service](#core-logic-gemini-service)
- [Frontend Components Overview](#frontend-components-overview)
- [Styling](#styling)

---

## About The Project

HASH is a web application designed to combat financial fraud by providing users with a simple and instantaneous way to verify the authenticity of transaction receipts and the risk associated with cryptocurrency wallets or transaction IDs.

It leverages the power of Google's Gemini AI to perform two primary functions:
1.  **Image Analysis**: It scans uploaded receipt images for signs of tampering, such as mismatched fonts, alignment issues, or edited figures.
2.  **Identifier Analysis**: It simulates a check on crypto wallets/txIDs against known fraud patterns and blockchain data to provide a risk assessment.

The goal is to provide a unified, user-friendly "trust layer" for modern commerce, accessible to everyone from P2P crypto traders to POS agents and everyday online shoppers.

## Key Features

-   **Receipt Verification**: Upload a receipt (PNG, JPG, etc.) for AI-powered authenticity analysis.
-   **Crypto Wallet/TxID Check**: Paste a wallet address or transaction ID for a risk assessment.
-   **Instant AI-Powered Results**: Get a clear, color-coded verdict (`Valid`, `Suspicious`, `Fake`, etc.) in seconds.
-   **Detailed Breakdown**: Results include a reason for the verdict and extracted transaction details (sender, amount, etc.).
-   **Responsive Design**: Fully functional on both desktop and mobile devices.
-   **Dark/Light Mode**: User-toggleable theme for comfortable viewing in any lighting condition.

## Tech Stack

-   **Frontend**: React, TypeScript
-   **AI Engine**: Google Gemini API (`@google/genai`)
-   **Styling**: Tailwind CSS
-   **Icons**: Custom SVG components

## Project Structure

The project follows a standard React component-based architecture.

```
/
├── components/
│   ├── icons/                # SVG icon components
│   ├── Checker.tsx           # Core interactive fraud-checking component
│   ├── Header.tsx            # Navigation bar and theme toggle
│   ├── ResultCard.tsx        # Displays the AI verification result
│   └── ...                   # Other sectional components (Hero, Pricing, etc.)
│
├── contexts/
│   └── ThemeContext.tsx      # Manages the dark/light mode state globally
│
├── services/
│   └── geminiService.ts      # Handles all communication with the Google Gemini API
│
├── types.ts                  # TypeScript type definitions (e.g., VerificationResult)
├── App.tsx                   # Main application component, layout assembly
├── index.html                # The single HTML entry point
├── index.tsx                 # React application root
└── README.md                 # This file
```

---

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or newer recommended)
-   A package manager like `npm` or `yarn`

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone <your-repository-url>
    cd <repository-folder>
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Set up environment variables:**
    This project requires a Google Gemini API key. Create a file named `.env` in the root of the project and add your key.

    ```
    # .env
    API_KEY=your_google_gemini_api_key_here
    ```

    **Important**: The application code in `services/geminiService.ts` expects this variable as `process.env.API_KEY`. The build environment must make this variable available.

4.  **Run the development server:**
    ```sh
    npm run dev
    ```
    This will start the application, typically on `http://localhost:5173`.

---

## Environment Variables

The application relies on the following environment variable to function:

-   `API_KEY`: **(Required)** Your API key for the Google Gemini service. This is used to authenticate requests made from `geminiService.ts`.

---

## Core Logic: Gemini Service

All AI-related logic is centralized in `src/services/geminiService.ts`. This file is of particular interest to backend developers or those looking to modify the AI's behavior.

### `verifyReceipt(receiptImage: File)`

-   **Purpose**: To analyze an image of a receipt.
-   **Process**:
    1.  It takes a `File` object as input.
    2.  The `fileToGenerativePart` helper function converts the image file into a Base64 string, which is the format required by the Gemini API for image analysis.
    3.  It sends the image along with a detailed text prompt to the `gemini-2.5-flash` model.
    4.  It uses `responseSchema` to instruct the AI to return a structured JSON object, ensuring a consistent and predictable response format.

### `checkWalletOrTx(identifier: string)`

-   **Purpose**: To analyze a cryptocurrency wallet address or transaction ID.
-   **Process**:
    1.  It takes a string identifier as input.
    2.  It constructs a prompt asking the AI to simulate a check against common fraud patterns and blockchain data.
    3.  Similar to `verifyReceipt`, it uses `responseSchema` to enforce a JSON output.
    4.  The response includes a status, a reason, and a simulated plausible transaction history for wallets.

---

## Frontend Components Overview

-   `Checker.tsx`: This is the heart of the user interaction. It manages the state for the active tab (Receipt vs. Wallet), file uploads, input text, loading status, errors, and the final result. It orchestrates calls to `geminiService.ts`.

-   `ResultCard.tsx`: A presentational component that takes a `VerificationResult` object and displays it in a user-friendly, color-coded card. The styling of the card (colors, icon) dynamically changes based on the `VerificationStatus`.

-   `Header.tsx`: Manages the sticky navigation header. It includes the JavaScript logic for smooth scrolling to different sections of the page, accounting for the header's height to prevent content from being obscured. It also handles the mobile menu state.

-   `ThemeContext.tsx` & `ThemeToggle.tsx`: Together, these provide the dark/light mode functionality. `ThemeContext` uses React Context and `localStorage` to persist the user's choice, while `ThemeToggle` is the UI button that allows the user to switch modes.

## Styling

-   **Tailwind CSS**: The project is styled using the utility-first CSS framework Tailwind CSS.
-   **In-line Config**: The Tailwind configuration is defined directly within a `<script>` tag in `index.html` for simplicity in this development environment.
-   **Dark Mode**: Handled using Tailwind's `dark:` variant. The `dark` class is toggled on the `<html>` element by the `ThemeContext`.

