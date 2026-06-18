"use client";

import React, { useState } from 'react';
import Icons from './Icons';
import Reveal from './Reveal';

const InputField = ({ label, id, type, placeholder, value, error, onChange, disabled }) => (
  <div className="space-y-1.5">
    <label htmlFor={id} className="block text-sm font-medium text-zinc-300">{label}</label>
    <div className="relative">
      {id === 'phone' && <span className="absolute left-3.5 top-2.5 text-sm text-zinc-500 font-medium">+91</span>}
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`flex h-10 w-full rounded-md border bg-zinc-950/50 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 transition-colors ${
          id === 'phone' ? 'pl-11' : ''
        } ${
          error ? 'border-red-500/50 focus-visible:ring-red-500/50' : 'border-zinc-800 focus-visible:ring-violet-500/50 focus-visible:border-violet-500'
        }`}
        placeholder={placeholder}
      />
    </div>
    {error && <p className="text-xs text-red-400 font-medium mt-1">{error}</p>}
  </div>
);

const RegistrationForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    else if (formData.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) newErrors.email = 'Valid email is required';

    const phoneRegex = /^\d{10}$/;
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!phoneRegex.test(formData.phone)) newErrors.phone = 'Must be exactly 10 digits';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone' && value && !/^\d+$/.test(value)) return;
    if (name === 'phone' && value.length > 10) return;

    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setStatus('success');
        setMessage(data.message);
        setFormData({ name: '', email: '', phone: '' });
      } else {
        setStatus('error');
        setMessage(data.message || 'Validation failed');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Internal server error. Please try again.');
    }
  };

  return (
    <section id="register" className="py-24 bg-zinc-950 relative border-t border-zinc-900 overflow-hidden">
      {/* Background Glows for Form Section */}
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 backdrop-blur-xl shadow-2xl overflow-hidden p-8">
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-bold tracking-tight text-zinc-50">Secure Your Spot</h3>
              <p className="text-sm text-zinc-400 mt-2 font-light">Seats are limited for our upcoming July cohort.</p>
            </div>

            {status === 'success' ? (
              <div className="py-12 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 flex items-center justify-center mb-6">
                  <Icons.Check />
                </div>
                <h4 className="text-xl font-semibold text-zinc-100 mb-2">Registration Successful!</h4>
                <p className="text-zinc-400 text-sm mb-8 font-light">{message}</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="h-10 px-6 rounded-md border border-zinc-700 bg-zinc-800 text-sm font-medium text-zinc-100 hover:bg-zinc-700 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
                >
                  Register Another Student
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {status === 'error' && (
                  <div className="p-3 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium animate-in slide-in-from-top-2">
                    {message}
                  </div>
                )}

                <InputField label="Student Name" id="name" type="text" placeholder="John Doe" value={formData.name} error={errors.name} onChange={handleChange} disabled={status === 'loading'} />
                <InputField label="Parent's Email" id="email" type="email" placeholder="john@example.com" value={formData.email} error={errors.email} onChange={handleChange} disabled={status === 'loading'} />
                <InputField label="Phone Number" id="phone" type="tel" placeholder="9876543210" value={formData.phone} error={errors.phone} onChange={handleChange} disabled={status === 'loading'} />

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full h-11 inline-flex items-center justify-center rounded-md bg-violet-600 px-8 text-sm font-medium text-white transition-all duration-300 hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 disabled:pointer-events-none disabled:opacity-50 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                  {status === 'loading' ? (
                    <div className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Processing...</span>
                    </div>
                  ) : (
                    'Complete Registration'
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default RegistrationForm;
