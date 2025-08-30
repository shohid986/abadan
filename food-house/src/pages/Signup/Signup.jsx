import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', roomNumber: '', password: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const navigate = useNavigate()

  const handleSignup = async (e) => {
    e.preventDefault();
    console.log(form)
    try {
     const res = await axios.post('http://localhost:5000/signup', form);
      alert('Signup successful');
      console.log(res.data)
      navigate("/login")
      
    } catch (err) {
      alert('Signup failed', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <form onSubmit={handleSignup} className="card w-96 p-8 bg-base-100 shadow-xl">
        <h2 className="text-2xl mb-4">Signup</h2>
        <input name="name" placeholder="Name" className="input input-bordered mb-4" onChange={handleChange} />
        <input name="email" placeholder="Email" className="input input-bordered mb-4" onChange={handleChange} />
        <input name="roomNumber" placeholder="Room Number" className="input input-bordered mb-4" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" className="input input-bordered mb-4" onChange={handleChange} />
        <button type="submit" className="btn btn-primary">Signup</button>
        <span className='underline mt-2'><Link to="/login">No Account? Sign up</Link></span>
      </form>
    </div>
  );
}
