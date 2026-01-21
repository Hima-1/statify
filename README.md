# Statify

**Live Demo**: [https://statify.stis.ac.id/](https://statify.stis.ac.id/)

## Student Identity
**Name**: Himawan Wahid Ikhwansyah  
**NIM**: 222112094  
**Thesis Title**: Pengembangan Statify: Aplikasi Analisis Statistik Modul Manajemen Data dan Analisis Deskriptif  
**Supervisor**: Farid Ridho, S.S.T., M.T.

## 🚀 Deployment Guide

### Prerequisites
- [Docker](https://docs.docker.com/get-docker/) & [Docker Compose](https://docs.docker.com/compose/install/)
- [Node.js](https://nodejs.org/) (v18+) - *only if running without Docker*

### How to Run (Docker Compose) - Recommended

This is the easiest method as the environment is automatically isolated.

1. **Setup Environment Configuration**
   ```bash
   cp .env.example .env
   ```

2. **Start the Application**
   ```bash
   docker-compose up -d --build
   ```

3. **Access the Application**
   - **Frontend**: http://localhost:3001
   - **Backend**: http://localhost:5000

4. **Stop the Application**
   ```bash
   docker-compose down
   ```

### How to Run Manually (Without Docker)

Use this method if you need to debug the code or do not use Docker.

**1. Running the Backend**
```bash
cd backend

# Install dependencies
npm install

# Setup Environment
cp .env.example .env

# Build & Run
npm run build
npm start
```
*Backend will run at http://localhost:5000*

**2. Running the Frontend**
Open a new terminal:
```bash
cd frontend

# Install dependencies
npm install

# Setup Environment
cp .env.example .env

# Build & Run
npm run build
npm start -- -p 3001
```
*Frontend will run at http://localhost:3001*
