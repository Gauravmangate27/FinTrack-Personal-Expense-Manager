import React, { useState } from 'react';
import api from '../services/api';

type Props = { onAdded?: () => void };

const AddExpense: React.FC<Props> = ({ onAdded }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Others');
  const [date, setDate] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/expenses', { description, amount, category, date: date || undefined });
      setDescription('');
      setAmount('');
      setCategory('Others');
      setDate('');
      if (onAdded) onAdded();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={submit} style={{ marginTop: 10 }}>
      <div>
        <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />
      </div>
      <div>
        <input placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} type="number" step="0.01" required />
      </div>
      <div>
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option>Food</option>
          <option>Transportation</option>
          <option>Housing</option>
          <option>Utilities</option>
          <option>Entertainment</option>
          <option>Healthcare</option>
          <option>Shopping</option>
          <option>Others</option>
        </select>
      </div>
      <div>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      </div>
      <div style={{ marginTop: 8 }}>
        <button type="submit">Add Expense</button>
      </div>
    </form>
  );
};

export default AddExpense;
