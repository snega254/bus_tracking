---
description: Start the entire KASC Bus Tracking System stack (Backend, Frontend, Mobile)
---

This workflow starts all three components of the application.

1. **Start Backend Server**
   Runs the Node.js/Express API server.
   ```bash
   cd "d:\college projects\bus tracking system\kasc"
   // turbo
   node server.js
   ```

2. **Start Frontend Application**
   Runs the React web application (Vite).
   ```bash
   cd "d:\college projects\bus tracking system\kasc\frontend"
   // turbo
   npm run dev
   ```

3. **Start Mobile Application**
   Runs the Expo development server for the mobile app.
   ```bash
   cd "d:\college projects\bus tracking system\kasc\mobile"
   // turbo
   npm start
   ```
