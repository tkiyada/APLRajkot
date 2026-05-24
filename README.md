# APL Rajkot Smart Stadium Experience

Welcome to the **APL Rajkot Smart Stadium Experience** app! This modern, premium dark-mode web application provides fans with real-time match data, crowd density intelligence, smart queue management, and express ordering directly from their seats.

![Live Match Dashboard](public/apl_dashboard_screenshot.png)

## ✨ Features

- **Real-Time Cricket Scores**: Live match integration using CricAPI. See up-to-the-second scores, wickets, overs, and match status.
- **Dynamic Scorecard**: Deep-dive into the live match with full batting and bowling scorecards.
- **Live Crowd Heatmap**: Real-time crowd density visualization across all stadium zones to help you navigate and find less crowded areas.
- **Smart Queues**: Live tracking of wait times at various food courts and restrooms.
- **Express Order**: Order food and drinks right from your seat and get notified when it's ready.
- **Premium UI**: Built with modern web design principles featuring glassmorphism, dynamic animations, and neon gradients.

![Smart Venue App](public/apl_venue_screenshot.png)

## 🚀 Step-by-Step Walkthrough

Follow these steps to set up and run the application on your local machine:

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 2. Clone the Repository
Clone this repository to your local machine:
```bash
git clone https://github.com/yourusername/APLRajkot.git
cd APLRajkot
```

### 3. Install Dependencies
Run the following command to install all required packages:
```bash
npm install
```

### 4. Setup Environment Variables
To enable the live cricket scores feature, you need a free API key from [CricAPI](https://cricapi.com/).
1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and replace `your_api_key_here` with your actual CricAPI key:
   ```
   VITE_CRICAPI_KEY=your_actual_key_here
   ```

### 5. Run the Development Server
Start the Vite development server:
```bash
npm run dev
```

### 6. Experience the App
Open your browser and navigate to `http://localhost:5173/`. Enjoy the smart stadium experience!

---

**All rights reserved by [Tirthan Kiyada](https://www.linkedin.com/in/tkiyada/)**
