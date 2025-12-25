# Quick Setup Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies

```bash
# Install all dependencies (root, backend, and frontend)
npm run install-all
```

Or install separately:
```bash
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

### Step 2: Configure Backend

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` and set:
```
PORT=4000
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=development
```

### Step 3: Start the Application

From the root directory:

```bash
npm run dev
```

This starts:
- Backend server on `http://localhost:4000`
- Frontend app on `http://localhost:3000`
- GraphQL Playground on `http://localhost:4000/graphql`

### Step 4: Login

Open `http://localhost:3000` in your browser and login with:

**Admin Account:**
- Username: `admin`
- Password: `admin123`

**Employee Account:**
- Username: `employee`
- Password: `employee123`

## 🎯 What to Test

1. **Login** - Try both admin and employee accounts
2. **Grid View** - See employees in a 10-column table
3. **Tile View** - Switch to card-based view
4. **Filters** - Filter by department, class, age
5. **Sorting** - Sort by name, age, attendance, etc.
6. **Pagination** - Navigate through pages
7. **Detail View** - Click any employee to see full details
8. **Menu** - Try hamburger menu and horizontal menu
9. **Admin Features** - As admin, try delete/flag actions (in tile view)

## 🐛 Troubleshooting

### Port Already in Use
If port 4000 or 3000 is in use:
- Backend: Change `PORT` in `backend/.env`
- Frontend: Set `PORT=3001` in `frontend/.env` or use `PORT=3001 npm start`

### Module Not Found
```bash
# Delete node_modules and reinstall
rm -rf node_modules backend/node_modules frontend/node_modules
npm run install-all
```

### GraphQL Connection Error
- Ensure backend is running on port 4000
- Check `frontend/src/apollo/client.js` has correct URL
- Verify CORS is enabled in backend

## 📝 Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Check [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions
- Explore the GraphQL Playground at `http://localhost:4000/graphql`

## 🎨 Features to Explore

- **Hamburger Menu**: Click the menu icon (top-left) to see sidebar navigation
- **Sub-menus**: Some menu items have expandable sub-menus
- **View Toggle**: Switch between Grid and Tile views
- **Filters Panel**: Click "Filters" to show/hide filter options
- **Sort Dropdown**: Hover over "Sort" to see sorting options
- **Employee Actions**: In tile view, click the "⋮" menu for admin actions
- **Detail Navigation**: Click any employee to see full details, then click "Back"

Enjoy exploring the application! 🚀

