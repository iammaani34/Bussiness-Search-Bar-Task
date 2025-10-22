# Vercel Deployment Guide for Business Search App

This guide will help you deploy your React frontend and Express.js backend to Vercel.

## Prerequisites

1. **GitHub account** - Your code should be in a GitHub repository
2. **Vercel account** - Sign up at [vercel.com](https://vercel.com)
3. **Node.js** - Make sure you have Node.js installed locally

## Step 1: Prepare Your Repository

### 1.1 Push your code to GitHub
```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit for Vercel deployment"

# Add remote origin (replace with your GitHub repo URL)
git remote add origin https://github.com/yourusername/business-search-app-task.git

# Push to GitHub
git push -u origin main
```

### 1.2 Create environment variables file
Create a `.env` file in your project root:
```bash
# For local development
VITE_API_URL=http://localhost:5000
```

## Step 2: Deploy Backend (Server) to Vercel

### 2.1 Deploy Server as a separate Vercel project

1. **Go to Vercel Dashboard**
   - Visit [vercel.com/dashboard](https://vercel.com/dashboard)
   - Click "New Project"

2. **Import from GitHub**
   - Select your repository: `business-search-app-task`
   - Choose "Import" for the entire repository

3. **Configure Backend Deployment**
   - **Framework Preset**: Other
   - **Root Directory**: `server`
   - **Build Command**: Leave empty (not needed for Node.js)
   - **Output Directory**: Leave empty
   - **Install Command**: `npm install`

4. **Environment Variables**
   - Add any environment variables your server needs
   - For now, you can leave this empty

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Note down the deployment URL (e.g., `https://your-server-name.vercel.app`)

### 2.2 Test Backend Deployment
Visit your backend URL and add `/api/health` to test:
```
https://your-server-name.vercel.app/api/health
```

## Step 3: Deploy Frontend (Client) to Vercel

### 3.1 Deploy Client as a separate Vercel project

1. **Create New Project in Vercel**
   - Go to Vercel Dashboard
   - Click "New Project"
   - Import the same repository again

2. **Configure Frontend Deployment**
   - **Framework Preset**: Vite
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

3. **Environment Variables**
   - Add: `VITE_API_URL` = `https://your-server-name.vercel.app`
   - This connects your frontend to your deployed backend

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Note down the frontend URL (e.g., `https://your-client-name.vercel.app`)

## Step 4: Alternative - Deploy as Monorepo (Recommended)

### 4.1 Single Vercel Project Setup

1. **Import Repository**
   - Go to Vercel Dashboard
   - Click "New Project"
   - Import your repository

2. **Configure Build Settings**
   - **Framework Preset**: Other
   - **Root Directory**: Leave empty (use root)
   - **Build Command**: `cd client && npm run build`
   - **Output Directory**: `client/dist`
   - **Install Command**: `cd client && npm install && cd ../server && npm install`

3. **Environment Variables**
   - Add: `VITE_API_URL` = `/api` (for relative API calls)

4. **Update Vercel Configuration**
   The `vercel.json` file in your root directory will handle routing:
   - API calls to `/api/*` will go to your server
   - All other requests will serve your React app

## Step 5: Update Frontend for Production

### 5.1 Update API URL for Production
In your `client/src/App.jsx`, the code is already set up to use environment variables:

```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
```

### 5.2 For Monorepo Deployment
If using the monorepo approach, update the API calls to use relative URLs:

```javascript
// Change this line in App.jsx:
const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";
```

## Step 6: Test Your Deployment

### 6.1 Test Backend
```bash
curl https://your-server-name.vercel.app/api/health
```

### 6.2 Test Frontend
1. Visit your frontend URL
2. Try searching for a business
3. Check browser console for any errors

### 6.3 Test Full Integration
1. Open your deployed frontend
2. Search for a business (e.g., "hammad")
3. Verify that results appear in the dropdown

## Step 7: Custom Domain (Optional)

1. **In Vercel Dashboard**
   - Go to your project settings
   - Click "Domains"
   - Add your custom domain
   - Follow DNS configuration instructions

## Troubleshooting

### Common Issues:

1. **CORS Errors**
   - Your server already has CORS enabled
   - If issues persist, check the CORS configuration

2. **API Not Found**
   - Verify the API URL in environment variables
   - Check that your server is deployed correctly

3. **Build Failures**
   - Check the build logs in Vercel dashboard
   - Ensure all dependencies are in package.json

4. **Environment Variables**
   - Make sure environment variables are set in Vercel dashboard
   - Redeploy after adding new environment variables

### Debug Steps:

1. **Check Vercel Function Logs**
   - Go to your project in Vercel dashboard
   - Click "Functions" tab
   - Check logs for any errors

2. **Test API Endpoints Directly**
   - Use tools like Postman or curl to test your API
   - Verify the API returns expected responses

3. **Check Browser Console**
   - Open browser developer tools
   - Look for any JavaScript errors
   - Check network tab for failed requests

## Environment Variables Summary

### For Backend (Server):
- No specific environment variables required for basic functionality

### For Frontend (Client):
- `VITE_API_URL`: The URL of your deployed backend API

## Final URLs Structure

After deployment, you'll have:
- **Frontend**: `https://your-app-name.vercel.app`
- **Backend API**: `https://your-app-name.vercel.app/api/` (if using monorepo)
- **Backend API**: `https://your-server-name.vercel.app/api/` (if using separate deployments)

## Next Steps

1. **Monitor Performance**: Use Vercel Analytics to monitor your app
2. **Set up CI/CD**: Your app will auto-deploy when you push to GitHub
3. **Add Error Tracking**: Consider adding Sentry or similar for error monitoring
4. **Optimize**: Use Vercel's performance insights to optimize your app

Your business search app should now be live and accessible to users worldwide! 🚀
