# Backend Setup Guide for Drag & Drop Grocery ERP

This guide will help you set up the MongoDB backend for your website.

## Prerequisites

1. **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** - Choose one option:
   - **Option A**: Install MongoDB locally - [Download MongoDB Community Server](https://www.mongodb.com/try/download/community)
   - **Option B**: Use MongoDB Atlas (Cloud) - [Sign up for free](https://www.mongodb.com/cloud/atlas/register)

## Step 1: Install MongoDB

### Option A: Local MongoDB Installation

1. Download and install MongoDB Community Server from the official website
2. Start MongoDB service:
   - **Windows**: MongoDB should start automatically as a service
   - **Mac/Linux**: Run `mongod` in terminal or start as service

### Option B: MongoDB Atlas (Cloud - Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier available)
4. Create a database user
5. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/dragdrop`)

## Step 2: Install Backend Dependencies

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install npm packages:
```bash
npm install
```

## Step 3: Configure Environment Variables

1. The `.env` file should already exist in the `backend` folder. If not, create it manually.

2. Update the `.env` file with your MongoDB connection string:

   **For Local MongoDB:**
   ```
   MONGODB_URI=mongodb://localhost:27017/dragdrop
   ```

   **For MongoDB Atlas:**
   ```
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/dragdrop
   ```

   Replace `your-username` and `your-password` with your MongoDB Atlas credentials.

3. Other environment variables in `.env`:
   ```
   PORT=3000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5174
   ```

## Step 4: Start the Backend Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

You should see:
```
✅ Connected to MongoDB successfully
🚀 Server is running on port 3000
📍 Environment: development
🔗 API URL: http://localhost:3000/api
```

## Step 5: Verify Backend is Running

Open your browser and visit: `http://localhost:3000/api/health`

You should see:
```json
{
  "status": "OK",
  "message": "Backend server is running",
  "timestamp": "..."
}
```

## Step 6: Configure Frontend (Optional)

If your backend runs on a different URL, update the frontend:

1. Create a `.env` file in the `DragDrop` folder:
```
VITE_API_URL=http://localhost:3000/api
```

2. Restart your frontend development server

## API Endpoints Available

### Health Check
- `GET http://localhost:3000/api/health` - Check server status

### Trial Submissions
- `POST http://localhost:3000/api/trials` - Submit free trial request
- `GET http://localhost:3000/api/trials` - Get all trials (admin)
- `GET http://localhost:3000/api/trials/:id` - Get specific trial
- `GET http://localhost:3000/api/trials/stats/summary` - Get statistics

### Contact Form
- `POST http://localhost:3000/api/contact` - Submit contact form
- `GET http://localhost:3000/api/contact` - Get all contacts (admin)

## Testing the API

### Test with cURL:

**Submit a trial:**
```bash
curl -X POST http://localhost:3000/api/trials \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 9876543210",
    "businessName": "Test Store",
    "businessType": "grocery",
    "plan": "basic"
  }'
```

### Test with Browser:
Visit the Free Trial page on your frontend and submit the form. Check the browser console for any errors.

## Troubleshooting

### MongoDB Connection Error

1. **Check MongoDB is running:**
   - Local: Make sure MongoDB service is running
   - Atlas: Check your IP is whitelisted in MongoDB Atlas

2. **Verify connection string:**
   - Check `.env` file has correct `MONGODB_URI`
   - For Atlas, ensure password is URL-encoded if it contains special characters

3. **Check network:**
   - Ensure port 3000 is not blocked by firewall
   - For Atlas, ensure your IP is whitelisted

### CORS Errors

If you see CORS errors in the browser:
- Verify `FRONTEND_URL` in `.env` matches your frontend URL
- Default is `http://localhost:5174`

### Port Already in Use

If port 3000 is already in use:
- Change `PORT` in `.env` to another port (e.g., 3001)
- Update `FRONTEND_URL` if needed

## Next Steps

- The frontend is already configured to use the API
- Test by submitting the free trial form
- Check MongoDB to see stored data
- Consider adding authentication for admin endpoints

## Database Models

The backend creates two collections in MongoDB:

1. **trials** - Stores free trial submissions
2. **contacts** - Stores contact form submissions

You can view these in:
- MongoDB Compass (for local MongoDB)
- MongoDB Atlas Dashboard (for cloud)



