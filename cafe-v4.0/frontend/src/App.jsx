import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import OrderPage from './components/OrderPage';
import KitchenPage from './components/KitchenPage';
import DisplayPage from './components/DisplayPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<OrderPage />} />
      <Route path="/kitchen" element={<KitchenPage />} />
      <Route path="/display" element={<DisplayPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
