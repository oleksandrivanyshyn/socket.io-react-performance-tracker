# Real-Time Performance Tracker 📈

A distributed monitoring system built to track hardware performance across multiple machines in real-time. This project demonstrates advanced **Socket.io** implementations, including the use of the **Node.js Cluster** module for scaling and a modern **React** frontend for visualization.

## 🚀 Key Features
* **Real-Time Monitoring:** Instant visualization of CPU load and memory usage across all connected clients.
* **Distributed Architecture:** Supports multiple "Node Clients" sending data to a central server.
* **Node.js Cluster Support:** The server utilizes the `cluster` module to handle high volumes of socket connections efficiently.
* **Dynamic React Dashboard:** Automatically adds and removes monitoring widgets as clients connect or disconnect.
* **Hardware Metrics:** Tracks CPU model, core count, clock speed, total/free memory, and system uptime.
* **Visual Load Indicators:** Uses Canvas-based animations to represent current CPU pressure.

## 🛠 Tech Stack
* **Backend:** Node.js, Express, Socket.io (with Redis-ready Cluster architecture).
* **Clients:** Node.js (Data Collector), React (Dashboard Viewer).
* **Hardware API:** Node `os` module.
* **Styling:** HTML5 Canvas, CSS3, Bootstrap 5.

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/oleksandrivanyshyn/socket.io-react-performance-tracker.git
   ```

2. **Set up the Server:**
   ```bash
   cd socket.io-react-performance-tracker/server
   npm install
   node servers.js
   ```

3. **Set up the Node Client (The Data Collector):**
   *Open a new terminal:*
   ```bash
   cd socket.io-react-performance-tracker/nodeClient
   npm install
   node index.js
   ```

4. **Set up the React Client (The Dashboard):**
   *Open a new terminal:*
   ```bash
   cd socket.io-react-performance-tracker/react-client
   npm install
   npm start
   ```
5.  View the Dashboard:
    Open your browser and navigate to: [http://localhost:3001](https://www.google.com/search?q=http://localhost:3001)
    
## 📖 How it Works
1. **The Server** (`/server`) acts as a central hub, managing socket communication between data sources and viewers.
2. **The Node Client** (`/nodeClient`) runs on any machine you want to monitor. It captures OS metrics every second and emits them to the server.
3. **The React Client** (`/react-client`) connects to the server as a "viewer" and renders a dedicated widget for each connected machine.
