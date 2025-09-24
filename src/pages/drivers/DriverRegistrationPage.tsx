import React from 'react';
import DriverRegistrationForm from '../../components/drivers/DriverRegistrationForm';

export default function DriverRegistrationPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Become a Driver</h1>
      <DriverRegistrationForm />
    </div>
  );
}