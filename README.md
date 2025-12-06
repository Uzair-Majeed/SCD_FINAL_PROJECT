# NodeVault - Secure Password Manager CLI

**Author:** Uzair Majeed | **Roll No:** 23I-3063 | **Program:** SE-B | **Project:** SCD-PROJECT

## 📌 Overview
NodeVault is a secure password manager command-line application built with Node.js and MongoDB, fully containerized using Docker. This project demonstrates environment consistency, containerization, and multi-service orchestration for a Software Construction & Development course.

## 🔗 Repository & Docker Images
- **GitHub Repository:** [SCD_FINAL_PROJECT](https://github.com/Uzair-Majeed/SCD_FINAL_PROJECT)
- **Docker Hub Images:**
  - `uzairmajeed6969/nodeapp:latest`
  - `uzairmajeed6969/nodevault:1.0`
  - `uzairmajeed6969/scdproject25-backend:latest`

## 🚀 Quick Start

### Prerequisites
- Docker installed
- Docker Compose installed
- Git installed

### Using Docker Compose (Recommended)
```bash
# Clone the repository
git clone https://github.com/Uzair-Majeed/SCD_FINAL_PROJECT
cd SCD_FINAL_PROJECT

# Create environment file
cp .env.example .env

# Build and start the application
docker-compose up --build
```

### Using Docker Manually
```bash
# Create Docker network and volume
docker network create nodevault-net
docker volume create nodevault-mongo-data

# Start MongoDB container
docker run -d --name nodevault-mongo --network nodevault-net \
  -v nodevault-mongo-data:/data/db mongo:4.4

# Start NodeVault application
docker run -d --name nodevault-app --network nodevault-net \
  -p 3000:3000 -e MONGO_URI="mongodb://nodevault-mongo:27017/vaultdb" \
  uzairmajeed6969/nodevault:1.0
```

## 🏗️ Architecture
```
┌─────────────────────────────────┐
│        NodeVault CLI App        │
│         (Node.js + Express)   	│
│        Port: 3000               │
└───────────────—─────────────────┘
                │ REST API
                ▼
┌─────────────────────────────────┐
│       MongoDB Database          │
│       (Containerized)           │
│       Port: 27017               │
└─────────────────────────────────┘
```

## ✨ Features
- **Secure Password Storage** - Encrypted vault for credentials
- **Search Functionality** - Find records by name or category
- **Sorting Capabilities** - Sort by date, name, or category
- **Export Vault** - Export all records to JSON file
- **Vault Statistics** - Display record counts and metrics
- **Automatic Backups** - Auto-backup on add/remove operations
- **Containerized** - Fully Dockerized application
- **Data Persistence** - MongoDB with Docker volumes

## 📂 Project Structure
```
SCD_FINAL_PROJECT/
├── docker-compose.yml          # Multi-container orchestration
├── Dockerfile                  # Application containerization
├── package.json               # Dependencies
├── package-lock.json          # Locked dependencies
├── .env.example               # Environment template
├── .gitignore                 # Git ignore rules
├── README.md                  # This file
├── src/
│   ├── app.js                # Main application entry point
│   ├── db.js                 # MongoDB connection handler
│   └── features/             # Extended functionality modules
└── backups/                  # Auto-generated backup files
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
MONGO_URI=mongodb://nodevault-mongo:27017/vaultdb
```

### Docker Compose Configuration
The `docker-compose.yml` file defines:
- **backend service**: Node.js application with environment variables
- **mongo service**: MongoDB database with persistent volume
- **Bridge network**: For inter-container communication
- **Named volume**: For data persistence

## 📝 Development Phases

### Phase 1: Environment Consistency
- Identified Node.js version incompatibility (required 18+)
- Containerized application to eliminate environment dependencies
- Built and pushed Docker images to Docker Hub

### Phase 2: Feature Development
- Added search, sort, export, and statistics functionality
- Implemented automatic backup system
- Integrated MongoDB using Docker containers
- Created feature branch and merged to main

### Phase 3: Containerization
- Created optimized Dockerfile
- Built and tested NodeVault image
- Pushed versioned image to Docker Hub

### Phase 4: Manual Deployment
- Created Docker network for communication
- Set up persistent volume for MongoDB
- Configured environment variables
- Tested data persistence across container restarts

### Phase 5: Docker Compose Orchestration
- Simplified deployment with single command
- Automated service dependencies
- Maintained network and volume configuration
- Streamlined development workflow

## 🐳 Docker Commands Reference

### Build and Run
```bash
# Build Docker image
docker build -t nodevault .

# Run container
docker run -p 3000:3000 --env-file .env nodevault

# View running containers
docker ps

# View logs
docker logs <container_id>
```

### Docker Hub Operations
```bash
# Tag and push to Docker Hub
docker tag nodevault:latest uzairmajeed6969/nodevault:latest
docker push uzairmajeed6969/nodevault:latest

# Pull from Docker Hub
docker pull uzairmajeed6969/nodevault:latest
```

### Cleanup
```bash
# Stop and remove containers
docker-compose down

# Remove all unused resources
docker system prune -a

# Remove specific volumes
docker volume rm nodevault-mongo-data
```

## 🧪 Testing
1. **Application Functionality:**
   ```bash
   # Access the application (CLI-based)
   # The application runs as a CLI tool inside the container
   ```
   
2. **Database Connection:**
   - Verify MongoDB is accessible from the app container
   - Test data persistence across container restarts

3. **Network Testing:**
   ```bash
   # Check if containers can communicate
   docker exec nodevault-app ping nodevault-mongo
   ```

## 📊 Learning Outcomes
- **Environment Consistency**: Solved dependency issues with Docker
- **Containerization**: Packaged application and database in containers
- **Orchestration**: Managed multi-container setup with Docker Compose
- **Networking**: Configured inter-container communication
- **Persistence**: Implemented data persistence with Docker volumes
- **CI/CD**: Docker Hub integration for image distribution

## 🔍 Troubleshooting

### Common Issues
1. **Port Already in Use**: Change port mapping in `docker-compose.yml`
2. **MongoDB Connection Failed**: Check network configuration and MongoDB status
3. **Environment Variables Not Loading**: Ensure `.env` file exists in root directory
4. **Permission Issues**: Run Docker commands with appropriate privileges

### Debugging Commands
```bash
# Check container logs
docker logs <container_name>

# Inspect container details
docker inspect <container_name>

# Access container shell
docker exec -it <container_name> /bin/sh

# Check network connectivity
docker network inspect nodevault-net
```

## 📄 License
This project was developed for educational purposes as part of the Software Construction & Development course.

## 🤝 Contributing
This is a course project. For educational reference only.

---

**Note:** This is a CLI-based application. Interaction occurs through the terminal interface within the Docker container. No web interface is provided on localhost:3000.

*Last Updated: December 6, 2025*

