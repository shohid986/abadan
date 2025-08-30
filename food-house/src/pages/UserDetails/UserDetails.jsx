import axios from "axios";
import React from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";

const UserDetails = () => {
  const [form, setForm] = useState({
    roomNumber: "",
    date: "",
    breakfast: "",
    lunch: "",
    dinner: "",
  });
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Menual Payment');
  const { id } = useParams();

  const handlePaymentSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload
    const paymentObj = {
      moneyAmount: amount,
    paymentMethod: paymentMethod,
    _id:id
    }
    console.log(paymentObj)
    try {
      const res = await axios.post("http://localhost:5000/add-payment", paymentObj);
      alert("Payment successfully added");
      console.log(res.data)
    } catch (error) {
      alert("add payment failed", error);
      console.log(error);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreateMeal = async (e) => {
    e.preventDefault();
    form._id = id;
    console.log(form);
    try {
      const res = await axios.post("http://localhost:5000/createmeal", form);
      alert("add Meal successful");
      console.log(res.data);
    } catch (err) {
      alert("Add meal failed", err);
      console.log(err);
    }
  };

  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-200">
      <h2 className="text-2xl mb-4">Add Meal</h2>
      <form
        onSubmit={handleCreateMeal}
        className="card w-96 p-8 bg-base-100 shadow-xl"
      >
        <input
          name="roomNumber"
          placeholder="Room Code"
          className="input input-bordered mb-4"
          onChange={handleChange}
        />
        <input
          name="date"
          type="date"
          placeholder="Date"
          className="input input-bordered mb-4"
          onChange={handleChange}
        />
        <input
          name="breakfast"
          placeholder="Breakfast"
          className="input input-bordered mb-4"
          onChange={handleChange}
        />
        <input
          name="lunch"
          placeholder="Lunch"
          className="input input-bordered mb-4"
          onChange={handleChange}
        />
        <input
          name="dinner"
          placeholder="Dinner"
          className="input input-bordered mb-4"
          onChange={handleChange}
        />
        <button type="submit" className="btn btn-primary">
          Signup
        </button>
      </form>

      <div className="my-8">
      <h2 className="text-2xl text-center mb-4">Add Balance</h2>
      <form
        onSubmit={handlePaymentSubmit}
        className="card w-96 p-8 bg-base-100 shadow-xl"
      >
        <legend className="fieldset-legend">Add Balance</legend>

        <label className="label">Money Amount</label>
        <input
          type="number"
          className="input input-bordered mb-4"
          placeholder="Money"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <label className="label">Payment Method</label>
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="select select-primary"
          required
        >
          <option disabled>Pick a Payment Method</option>
          <option>Menual Payment</option>
          <option>Online Payment</option>
        </select>

        <button type="submit" className="btn btn-primary mt-4">
          Submit
        </button>
      </form>
    </div>
    </div>
  );
};

export default UserDetails;
