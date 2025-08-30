import React, { useContext, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../../providers/AuthProvider';
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const {setUser, setLoading} = useContext(AuthContext);
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/login', { email, password });
      alert('Login successful');
      // localStorage.setItem('token', res.data.token);
      console.log(res.data)
      setUser(res.data);
      setLoading(false);
      navigate("/")
    } catch (error) {
      alert('Login failed', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <form onSubmit={handleLogin} className="card w-96 p-8 bg-base-100 shadow-xl">
        <h2 className="text-2xl mb-4">Login</h2>
        <input type="email" placeholder="Email" className="input input-bordered mb-4" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="input input-bordered mb-4" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit" className="btn btn-primary">Login</button>
        <span className='underline mt-2'><Link to="/signup">No Account? Sign up</Link></span>
      </form>
    </div>
  );
}
