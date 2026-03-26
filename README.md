# Expense Tracker App

A full-stack expense tracking application built with React, Node.js, Express, and MongoDB.

## Features

- ✅ Add, edit, and delete expenses
- 📊 Visual expense summary with pie charts
- 🏷️ Categorize expenses (Food, Transportation, Entertainment, etc.)
- 💰 Track total spending and transaction counts
- 📱 Responsive design with modern UI
- 📈 Real-time expense analytics

## Tech Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Recharts for data visualization
- Axios for API calls

### Backend
- Node.js with Express.js
- MongoDB with Mongoose ODM
- CORS for cross-origin requests
- RESTful API design

## Project Structure

```
expense-management/
├── backend/
│   ├── models/
│   │   └── Expense.js          # Mongoose schema
│   ├── routes/
│   │   └── expenses.js         # API routes
│   ├── package.json
│   ├── server.js               # Express server
│   └── .env                    # Environment variables
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ExpenseForm.tsx
│   │   │   ├── ExpenseList.tsx
│   │   │   └── ExpenseSummary.tsx
│   │   ├── types.ts
│   │   ├── App.tsx
│   │   ├── index.tsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── tsconfig.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (installed and running)
- npm or yarn

### 1. Clone and Setup Backend

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the backend directory:

```env
MONGODB_URI=mongodb://localhost:27017/expense-tracker
PORT=5000
```

### 3. Start Backend Server

```bash
npm run dev
```

The backend will be running on `http://localhost:5000`

### 4. Setup Frontend

```bash
cd ../frontend
npm install
```

### 5. Start Frontend Development Server

```bash
npm start
```

The frontend will be running on `http://localhost:3000`

## API Endpoints

### Expenses
- `GET /api/expenses` - Get all expenses
- `GET /api/expenses/:id` - Get single expense
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense
- `GET /api/expenses/category/:category` - Get expenses by category
- `GET /api/expenses/summary/total` - Get total expenses by category

### Expense Schema
```javascript
{
  description: String (required),
  amount: Number (required, min: 0),
  category: String (required, enum: ['Food', 'Transportation', 'Entertainment', 'Utilities', 'Healthcare', 'Shopping', 'Education', 'Other']),
  date: Date (required, default: Date.now),
  createdAt: Date (default: Date.now)
}
```

## Usage

1. **Add Expense**: Click "Add Expense" button and fill in the details
2. **Edit Expense**: Click the edit icon on any expense
3. **Delete Expense**: Click the trash icon on any expense
4. **View Summary**: See the expense breakdown by category in the summary panel
5. **Track Spending**: Monitor total expenses and transaction counts

## Development

### Backend Development
- Use `npm run dev` for development with nodemon
- API endpoints are documented with proper error handling
- MongoDB connection includes error handling

### Frontend Development
- Components are modular and reusable
- TypeScript for type safety
- Responsive design with Tailwind CSS
- Real-time data updates

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
