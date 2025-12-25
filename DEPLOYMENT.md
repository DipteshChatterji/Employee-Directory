# Deployment Guide

This guide will help you deploy the Employee Management System to various platforms.

## Quick Deploy Options

### Option 1: Vercel (Frontend) + Railway/Render (Backend) - Recommended

#### Backend Deployment (Railway/Render)

1. **Create a new project** on Railway or Render
2. **Connect your repository** or push your code
3. **Set root directory** to `backend`
4. **Set build command**: `npm install`
5. **Set start command**: `npm start`
6. **Add environment variables**:
   ```
   PORT=4000 (or auto-assigned)
   JWT_SECRET=your-super-secret-jwt-key-change-this
   NODE_ENV=production
   ```
7. **Deploy** and copy your backend URL (e.g., `https://your-app.railway.app`)

#### Frontend Deployment (Vercel)

1. **Create a new project** on Vercel
2. **Connect your repository**
3. **Set root directory** to `frontend`
4. **Set build command**: `npm run build`
5. **Add environment variable**:
   ```
   REACT_APP_GRAPHQL_URL=https://your-backend-url.railway.app/graphql
   ```
6. **Deploy**

### Option 2: Heroku (Both Frontend and Backend)

#### Backend

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-backend-app-name`
4. Set environment variables:
   ```bash
   heroku config:set JWT_SECRET=your-secret-key
   heroku config:set NODE_ENV=production
   ```
5. Deploy:
   ```bash
   cd backend
   git subtree push --prefix backend heroku main
   ```

#### Frontend

1. Create app: `heroku create your-frontend-app-name`
2. Set buildpack: `heroku buildpacks:set heroku/nodejs`
3. Set environment variable:
   ```bash
   heroku config:set REACT_APP_GRAPHQL_URL=https://your-backend-app.herokuapp.com/graphql
   ```
4. Deploy from frontend directory

### Option 3: Docker Deployment

1. **Build and run with Docker Compose**:
   ```bash
   docker-compose up -d
   ```

2. **Or deploy to cloud platforms supporting Docker**:
   - AWS ECS
   - Google Cloud Run
   - Azure Container Instances
   - DigitalOcean App Platform

### Option 4: Netlify (Frontend) + Any Backend Host

#### Frontend on Netlify

1. Connect your GitHub repository
2. Set build settings:
   - Build command: `cd frontend && npm install && npm run build`
   - Publish directory: `frontend/build`
3. Add environment variable:
   ```
   REACT_APP_GRAPHQL_URL=your-backend-url/graphql
   ```

## Environment Variables

### Backend (.env)
```env
PORT=4000
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=production
```

### Frontend
```env
REACT_APP_GRAPHQL_URL=https://your-backend-url/graphql
```

## Post-Deployment Checklist

- [ ] Backend is accessible at `/graphql` endpoint
- [ ] Frontend can connect to backend GraphQL endpoint
- [ ] CORS is properly configured (should be handled by Apollo Server)
- [ ] Environment variables are set correctly
- [ ] Test login with demo credentials
- [ ] Test employee listing
- [ ] Test grid and tile view switching
- [ ] Test employee detail view
- [ ] Test admin features (if logged in as admin)

## Troubleshooting

### CORS Issues
If you see CORS errors, ensure your backend allows your frontend domain:
```javascript
// In backend/server.js
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

### GraphQL Connection Issues
- Verify `REACT_APP_GRAPHQL_URL` is set correctly
- Check backend logs for errors
- Ensure backend is running and accessible

### Build Failures
- Ensure all dependencies are in package.json
- Check Node.js version compatibility (v14+)
- Review build logs for specific errors

## Production Considerations

1. **Database**: Replace in-memory data with a real database (PostgreSQL, MongoDB)
2. **Security**: 
   - Use strong JWT_SECRET
   - Enable HTTPS
   - Add rate limiting
   - Implement proper error logging
3. **Performance**:
   - Enable CDN for frontend assets
   - Use database connection pooling
   - Implement caching strategies
4. **Monitoring**: Set up error tracking (Sentry, LogRocket, etc.)

## Support

For issues or questions, refer to the main README.md file.

