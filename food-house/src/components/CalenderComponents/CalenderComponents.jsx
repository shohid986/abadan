import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { format } from "date-fns";

const CalenderComponents = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleDateChange = (date) => {
    setSelectedDate(date);
    console.log("Selected date:", format(date, "MMMM d, yyyy")); // e.g., July 19, 2025
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h2 className="text-xl mb-2">📅 Choose a Date</h2>
      <Calendar onChange={handleDateChange} value={selectedDate} />
      <div style={{ marginTop: "1rem" }}>
        <strong>Selected Date:</strong> {format(selectedDate, "MMMM d, yyyy")}
      </div>
    </div>
  );
};

export default CalenderComponents;