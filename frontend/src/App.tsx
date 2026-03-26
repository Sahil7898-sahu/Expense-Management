import React, { useState, useEffect } from 'react';
import { Expense, CategoryTotal } from './types';
import ExpenseList from './components/ExpenseList';
import ExpenseForm from './components/ExpenseForm';
import ExpenseSummary from './components/ExpenseSummary';
import { Plus, TrendingUp, IndianRupee } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/expenses';

const App: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categoryTotals, setCategoryTotals] = useState<CategoryTotal[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const fetchExpenses = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setExpenses(data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    }
  };

  const fetchCategoryTotals = async () => {
    try {
      const response = await fetch(`${API_URL}/summary/total`);
      const data = await response.json();
      setCategoryTotals(data);
    } catch (error) {
      console.error('Error fetching category totals:', error);
    }
  };

  useEffect(() => {
    fetchExpenses();
    fetchCategoryTotals();
  }, []);

  const handleAddExpense = async (expense: Omit<Expense, '_id' | 'createdAt'>) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(expense),
      });
      
      if (response.ok) {
        fetchExpenses();
        fetchCategoryTotals();
        setShowForm(false);
      }
    } catch (error) {
      console.error('Error adding expense:', error);
    }
  };

  const handleUpdateExpense = async (id: string, expense: Omit<Expense, '_id' | 'createdAt'>) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(expense),
      });
      
      if (response.ok) {
        fetchExpenses();
        fetchCategoryTotals();
        setEditingExpense(null);
        setShowForm(false);
      }
    } catch (error) {
      console.error('Error updating expense:', error);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        fetchExpenses();
        fetchCategoryTotals();
      }
    } catch (error) {
      console.error('Error deleting expense:', error);
    }
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Expense Tracker</h1>
          <p className="text-gray-600">Track and manage your daily expenses</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <IndianRupee className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Expenses</p>
                <p className="text-2xl font-bold text-gray-900">₹{totalExpenses.toFixed(2)}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Transactions</p>
                <p className="text-2xl font-bold text-gray-900">{expenses.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Plus className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-gray-900">{categoryTotals.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-medium text-gray-900">Recent Expenses</h2>
                  <button
                    onClick={() => setShowForm(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Expense
                  </button>
                </div>
              </div>
              <ExpenseList
                expenses={expenses}
                onEdit={(expense) => {
                  setEditingExpense(expense);
                  setShowForm(true);
                }}
                onDelete={handleDeleteExpense}
              />
            </div>
          </div>

          <div>
            <ExpenseSummary categoryTotals={categoryTotals} />
          </div>
        </div>

        {(showForm || editingExpense) && (
          <ExpenseForm
            expense={editingExpense}
            onSubmit={editingExpense ? (expense) => handleUpdateExpense(editingExpense._id!, expense) : handleAddExpense}
            onCancel={() => {
              setShowForm(false);
              setEditingExpense(null);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default App;
