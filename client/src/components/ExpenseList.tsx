import React, { useEffect, useState } from 'react';
import api from '../services/api';
import AddExpense from './AddExpense';
import { useAuth } from '../contexts/AuthContext';

type Expense = {
  id: number;
  description: string;
  amount: string;
  category: string;
  date: string;
};

const ExpenseList: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);
  const auth = useAuth();

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/expenses');
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Expenses</h2>
      <div style={{ marginBottom: 10 }}>
        <button onClick={() => auth.logout()}>Logout</button>
      </div>
      <AddExpense onAdded={load} />
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table style={{ width: '100%', marginTop: 10, borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>Date</th>
              <th style={{ textAlign: 'left' }}>Description</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th style={{ textAlign: 'left' }}>Category</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map(e => (
              <tr key={e.id}>
                <td>{new Date(e.date).toLocaleDateString()}</td>
                <td>{e.description}</td>
                <td style={{ textAlign: 'right' }}>${Number(e.amount).toFixed(2)}</td>
                <td>{e.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ExpenseList;
