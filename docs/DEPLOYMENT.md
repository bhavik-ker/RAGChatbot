# 🚀 Deployment Guide - Philippine History RAG Chatbot

This guide provides comprehensive instructions for deploying the RAG chatbot to production environments.

---

## 📋 Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Environment Configuration](#environment-configuration)
3. [Production Build](#production-build)
4. [Deployment Platforms](#deployment-platforms)
5. [SSL/HTTPS Setup](#sslhttps-setup)
6. [Monitoring and Logging](#monitoring-and-logging)
7. [Performance Optimization](#performance-optimization)
8. [Security Best Practices](#security-best-practices)
9. [Backup and Recovery](#backup-and-recovery)
10. [Troubleshooting](#troubleshooting)

---

## ✅ Pre-Deployment Checklist

### Code Quality
- [ ] All tests passing (`npm test` in both frontend and backend)
- [ ] No console errors or warnings
- [ ] Code reviewed and optimized
- [ ] Dependencies up to date
- [ ] Security vulnerabilities addressed (`npm audit fix`)

### Configuration
- [ ] Environment variables properly set
- [ ] API keys secured (not in code)
- [ ] CORS configured for production domain
- [ ] Rate limiting enabled
- [ ] Error handling comprehensive

### Data
- [ ] Vector store initialized with all documents
- [ ] Embeddings generated and tested
- [ ] Database backups created
- [ ] Sample queries tested

### Performance
- [ ] Frontend bundle optimized
- [ ] Images compressed
- [ ] API response times acceptable (<5s)
- [ ] Caching strategy implemented

---

## 🔧 Environment Configuration

### Backend Environment Variables

Create `.env` file in `backend/` folder:

```bash
# Required - OpenAI Configuration
OPENAI_API_KEY=sk-proj-your-actual-key-here

# Server Configuration
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com

# CORS Configuration
CORS_ORIGIN=https://your-frontend-domain.com

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000  # 15 minutes
RATE_LIMIT_MAX_REQUESTS=100  # 100 requests per window

# Logging
LOG_LEVEL=info  # debug, info, warn, error
LOG_FILE=logs/app.log

# Vector Store Configuration
VECTOR_STORE_PATH=./data/vectorStore
CHUNK_SIZE=1000
CHUNK_OVERLAP=200

# LLM Configuration
MODEL_NAME=gpt-4o-mini
TEMPERATURE=0.7
MAX_TOKENS=500
TOP_K_RESULTS=5

# Optional - Monitoring
SENTRY_DSN=your-sentry-dsn  # For error tracking
NEW_RELIC_LICENSE_KEY=your-key  # For APM
```

### Frontend Environment Variables

Create `.env.production` file in `frontend/` folder:

```bash
# API Endpoint
REACT_APP_API_URL=https://your-backend-domain.com

# Optional - Analytics
REACT_APP_GA_TRACKING_ID=UA-XXXXXXXXX-X  # Google Analytics
REACT_APP_HOTJAR_ID=your-hotjar-id  # Hotjar tracking

# Optional - Feature Flags
REACT_APP_ENABLE_ANALYTICS=true
REACT_APP_ENABLE_ERROR_REPORTING=true
```

### Security Notes

**Never commit `.env` files to version control!**

Add to `.gitignore`:
```
.env
.env.local
.env.production
.env.*.local
```

---

## 🏗️ Production Build

### Backend Build

```powershell
cd backend

# Install production dependencies only
npm ci --only=production

# Run database migrations (if applicable)
npm run migrate

# Initialize vector store
npm run init-system

# Test production configuration
$env:NODE_ENV="production"; npm start

# Verify endpoints
curl http://localhost:5000/health
```

### Frontend Build

```powershell
cd frontend

# Install dependencies
npm ci

# Create optimized production build
npm run build

# Build output goes to frontend/build/

# Test production build locally
npx serve -s build -l 3000
```

**Build Optimization:**
- Minified JavaScript and CSS
- Code splitting for faster loads
- Optimized images
- Source maps for debugging (optional)
- Service worker for caching (optional)

---

## 🌐 Deployment Platforms

### Option 1: Heroku (Recommended for Quick Deploy)

#### Backend Deployment

```powershell
# Install Heroku CLI
# Download from: https://devcenter.heroku.com/articles/heroku-cli

# Login to Heroku
heroku login

# Create app
cd backend
heroku create your-chatbot-backend

# Set environment variables
heroku config:set OPENAI_API_KEY=sk-proj-your-key
heroku config:set NODE_ENV=production
heroku config:set FRONTEND_URL=https://your-frontend.vercel.app

# Add buildpack
heroku buildpacks:set heroku/nodejs

# Deploy
git push heroku main

# Initialize system
heroku run npm run init-system

# View logs
heroku logs --tail

# Open app
heroku open
```

#### Create `Procfile` in backend/:
```
web: node server.js
```

#### Frontend Deployment (Vercel)

```powershell
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy from frontend/ folder
cd frontend
vercel

# Set environment variables in Vercel dashboard
# REACT_APP_API_URL=https://your-backend.herokuapp.com

# Production deployment
vercel --prod
```

---

### Option 2: AWS (Scalable Production)

#### Backend on AWS Elastic Beanstalk

```powershell
# Install EB CLI
pip install awsebcli

# Initialize EB application
cd backend
eb init -p node.js-18 chatbot-backend

# Create environment
eb create chatbot-backend-prod

# Set environment variables
eb setenv OPENAI_API_KEY=sk-proj-your-key
eb setenv NODE_ENV=production

# Deploy
eb deploy

# Open app
eb open

# View logs
eb logs
```

#### Frontend on AWS S3 + CloudFront

```powershell
# Build frontend
cd frontend
npm run build

# Install AWS CLI
# Download from: https://aws.amazon.com/cli/

# Configure AWS
aws configure

# Create S3 bucket
aws s3 mb s3://your-chatbot-frontend

# Enable static website hosting
aws s3 website s3://your-chatbot-frontend --index-document index.html

# Upload build files
aws s3 sync build/ s3://your-chatbot-frontend --delete

# Create CloudFront distribution (optional, for CDN)
# Follow AWS console wizard
```

---

### Option 3: DigitalOcean (Cost-Effective)

#### Droplet Setup

```bash
# SSH into droplet
ssh root@your-droplet-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 (process manager)
sudo npm install -g pm2

# Clone repository
git clone https://github.com/yourusername/RAGChatbot.git
cd RAGChatbot

# Backend setup
cd backend
npm ci --only=production
cp .env.example .env
nano .env  # Edit with production values
npm run init-system

# Start with PM2
pm2 start server.js --name chatbot-backend
pm2 save
pm2 startup  # Follow instructions

# Frontend setup
cd ../frontend
npm ci
npm run build

# Install nginx
sudo apt-get install nginx

# Configure nginx (see below)
sudo nano /etc/nginx/sites-available/chatbot

# Enable site
sudo ln -s /etc/nginx/sites-available/chatbot /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### Nginx Configuration (`/etc/nginx/sites-available/chatbot`):

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend
    location / {
        root /root/RAGChatbot/frontend/build;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api/ {
        proxy_pass http://localhost:5000/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

### Option 4: Docker (Containerized)

#### Create `Dockerfile` in backend/:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Expose port
EXPOSE 5000

# Initialize system and start
CMD npm run init-system && node server.js
```

#### Create `Dockerfile` in frontend/:

```dockerfile
FROM node:18-alpine as build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build app
RUN npm run build

# Serve with nginx
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Create `docker-compose.yml` in root:

```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - OPENAI_API_KEY=${OPENAI_API_KEY}
      - NODE_ENV=production
      - FRONTEND_URL=http://localhost
    volumes:
      - ./backend/data:/app/data
    restart: unless-stopped

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    environment:
      - REACT_APP_API_URL=http://localhost:5000
    depends_on:
      - backend
    restart: unless-stopped
```

#### Deploy with Docker:

```powershell
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

---

## 🔒 SSL/HTTPS Setup

### Option 1: Let's Encrypt (Free SSL)

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Auto-renewal
sudo certbot renew --dry-run

# Certbot automatically configures nginx
```

### Option 2: Cloudflare (Free SSL + CDN)

1. Sign up at [cloudflare.com](https://www.cloudflare.com)
2. Add your domain
3. Update nameservers at your registrar
4. Enable "Flexible" or "Full" SSL in Cloudflare dashboard
5. Configure page rules for caching

### Nginx HTTPS Configuration:

```nginx
server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
    
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Frontend and API configuration...
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}
```

---

## 📊 Monitoring and Logging

### Application Monitoring

#### Option 1: PM2 Monitoring

```bash
# View dashboard
pm2 monit

# View logs
pm2 logs chatbot-backend

# Metrics
pm2 show chatbot-backend
```

#### Option 2: New Relic APM

```powershell
# Install New Relic agent
npm install newrelic --save

# Configure (backend/newrelic.js)
# Download config from New Relic dashboard

# Add to server.js (first line)
require('newrelic');
```

#### Option 3: Sentry Error Tracking

```powershell
# Install Sentry
npm install @sentry/node --save

# Configure in server.js
const Sentry = require("@sentry/node");

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

### Logging Strategy

#### Backend Logging (Winston):

```javascript
// utils/logger.js
const winston = require('winston');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple(),
  }));
}

module.exports = logger;
```

### Health Checks

Create monitoring endpoint:

```javascript
// routes/health.js
router.get('/health', (req, res) => {
  const health = {
    uptime: process.uptime(),
    message: 'OK',
    timestamp: Date.now(),
    environment: process.env.NODE_ENV,
    vectorStore: vectorStoreService.isInitialized(),
  };
  res.status(200).json(health);
});
```

Monitor with external services:
- **UptimeRobot**: Free uptime monitoring
- **StatusCake**: Comprehensive monitoring
- **Pingdom**: Advanced monitoring

---

## ⚡ Performance Optimization

### Backend Optimization

```javascript
// Enable compression
const compression = require('compression');
app.use(compression());

// Cache responses
const cache = require('memory-cache');

// Cache middleware
const cacheMiddleware = (duration) => {
  return (req, res, next) => {
    const key = '__express__' + req.originalUrl || req.url;
    const cachedBody = cache.get(key);
    if (cachedBody) {
      res.send(cachedBody);
      return;
    }
    res.sendResponse = res.send;
    res.send = (body) => {
      cache.put(key, body, duration * 1000);
      res.sendResponse(body);
    };
    next();
  };
};

// Use for health endpoint
app.get('/health', cacheMiddleware(30), healthController);
```

### Frontend Optimization

**Code Splitting:**
```javascript
// Use React.lazy for route-based splitting
import React, { lazy, Suspense } from 'react';

const ChatInterface = lazy(() => import('./components/ChatInterface'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ChatInterface />
    </Suspense>
  );
}
```

**Image Optimization:**
- Use WebP format
- Lazy load images
- Compress with tools like TinyPNG

### CDN Configuration

Use Cloudflare or AWS CloudFront for:
- Static asset caching
- Global content delivery
- DDoS protection
- SSL termination

---

## 🔐 Security Best Practices

### Environment Variables

```bash
# Never hardcode secrets
# ❌ Bad
const apiKey = "sk-proj-abc123";

# ✅ Good
const apiKey = process.env.OPENAI_API_KEY;
```

### Rate Limiting

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: 'Too many requests, please try again later',
});

app.use('/chat', limiter);
```

### Input Validation

```javascript
const { body, validationResult } = require('express-validator');

router.post('/chat',
  body('query').trim().isLength({ min: 1, max: 1000 }),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    // Process request...
  }
);
```

### CORS Configuration

```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ['GET', 'POST'],
  credentials: true,
}));
```

### Security Headers

```javascript
const helmet = require('helmet');

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
    },
  },
}));
```

---

## 💾 Backup and Recovery

### Vector Store Backup

```powershell
# Backup vector store
cd backend/data
tar -czf vectorStore-backup-$(date +%Y%m%d).tar.gz vectorStore/

# Upload to cloud storage (AWS S3)
aws s3 cp vectorStore-backup-*.tar.gz s3://your-backup-bucket/

# Restore from backup
tar -xzf vectorStore-backup-20240115.tar.gz
```

### Automated Backups

Create cron job (Linux):
```bash
# Edit crontab
crontab -e

# Add daily backup at 2 AM
0 2 * * * cd /path/to/backend/data && tar -czf vectorStore-backup-$(date +\%Y\%m\%d).tar.gz vectorStore/ && aws s3 cp vectorStore-backup-*.tar.gz s3://your-backup-bucket/
```

### Database Backup (if using PostgreSQL/MongoDB)

```bash
# PostgreSQL backup
pg_dump -U username -d database_name > backup.sql

# MongoDB backup
mongodump --db database_name --out /backup/path
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. "Cannot connect to backend"
**Symptoms:** Frontend shows connection errors  
**Solutions:**
- Check backend is running (`pm2 list` or `heroku logs`)
- Verify REACT_APP_API_URL is correct
- Check CORS configuration
- Verify firewall rules allow traffic

#### 2. "OpenAI API errors"
**Symptoms:** Chat responses fail  
**Solutions:**
- Verify OPENAI_API_KEY is valid
- Check API quota/billing
- Review rate limits
- Check error logs for specific OpenAI errors

#### 3. "Vector store not initialized"
**Symptoms:** "System not ready" errors  
**Solutions:**
- Run `npm run init-system`
- Check PDF files are in `backend/data/documents/`
- Verify write permissions on `backend/data/vectorStore/`
- Check logs for initialization errors

#### 4. "Slow response times"
**Symptoms:** Queries take >10 seconds  
**Solutions:**
- Check OpenAI API latency
- Reduce TOP_K_RESULTS in .env
- Enable response caching
- Optimize chunk size
- Consider upgrading server resources

#### 5. "Memory errors"
**Symptoms:** "JavaScript heap out of memory"  
**Solutions:**
```powershell
# Increase Node.js memory limit
$env:NODE_OPTIONS="--max-old-space-size=4096"
node server.js
```

### Debug Mode

Enable detailed logging:
```bash
LOG_LEVEL=debug npm start
```

### Production Monitoring Checklist

- [ ] Server uptime monitoring active
- [ ] Error tracking configured (Sentry)
- [ ] Performance monitoring enabled (New Relic)
- [ ] Log aggregation working
- [ ] Automated backups running
- [ ] SSL certificate auto-renewal set up
- [ ] Rate limiting tested
- [ ] Load testing completed
- [ ] Disaster recovery plan documented

---

## 📈 Scaling Considerations

### Horizontal Scaling

**Load Balancer Setup (Nginx):**
```nginx
upstream backend {
    server backend1.example.com;
    server backend2.example.com;
    server backend3.example.com;
}

server {
    location / {
        proxy_pass http://backend;
    }
}
```

### Caching Layer

**Redis for Session/Response Caching:**
```javascript
const redis = require('redis');
const client = redis.createClient({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
});

// Cache responses
app.get('/chat', async (req, res) => {
  const cacheKey = `chat:${req.query.query}`;
  const cached = await client.get(cacheKey);
  
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  
  const response = await generateResponse(req.query.query);
  await client.setex(cacheKey, 3600, JSON.stringify(response));
  res.json(response);
});
```

### Database Scaling

Consider:
- PostgreSQL with pgvector for vector search
- Pinecone for managed vector database
- Weaviate for semantic search at scale

---

## 🎯 Deployment Success Checklist

- [ ] All environment variables configured
- [ ] SSL certificate installed and auto-renewing
- [ ] Monitoring and alerting active
- [ ] Automated backups scheduled
- [ ] Error tracking configured
- [ ] Performance optimization applied
- [ ] Security headers enabled
- [ ] Rate limiting configured
- [ ] CORS properly set
- [ ] Health check endpoint working
- [ ] Logs being captured and rotated
- [ ] Documentation updated with production URLs
- [ ] Team trained on deployment process
- [ ] Rollback plan documented
- [ ] Load testing completed

---

**Deployment complete! Your RAG chatbot is now live! 🚀**

For ongoing maintenance, refer to the monitoring dashboard and review logs regularly.
