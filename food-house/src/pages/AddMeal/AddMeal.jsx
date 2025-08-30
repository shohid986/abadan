import axios from 'axios';
import React from 'react';
import { useState } from 'react';
import UsersSearch from '../../components/UsersSearch/UsersSearch';

const AddMeal = () => {
    const [form, setForm] = useState({ roomCode: '', date: '', breakfast: '',lunch: '', dinner: '' });
    
      const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

      const handleSignup = async (e) => {
    e.preventDefault();
    console.log(form.date)
         try {
     const res = await axios.post('http://localhost:5000/addmeal', form.date);
      alert('Signup successful');
      console.log(res.data)
      
    } catch (err) {
      alert('Signup failed', err);
    }

}
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-base-200">
          <h2 className="text-2xl mb-4">Add Meal</h2>
          <div className='my-10'><UsersSearch></UsersSearch></div>
      <form onSubmit={handleSignup} className="card w-96 p-8 bg-base-100 shadow-xl">
        <input name="roomCode" placeholder="Room Code" className="input input-bordered mb-4" onChange={handleChange} />
        <input name="date" type="date" placeholder="Date" className="input input-bordered mb-4" onChange={handleChange} />
        <input name="breakfast" placeholder="Breakfast" className="input input-bordered mb-4" onChange={handleChange} />
        <input name="lunch" placeholder="Lunch" className="input input-bordered mb-4" onChange={handleChange} />
        <input name="dinner" placeholder="Dinner" className="input input-bordered mb-4" onChange={handleChange} />
        <button type="submit" className="btn btn-primary">Add Meal</button>
      </form>
    </div>
    );
};

export default AddMeal;