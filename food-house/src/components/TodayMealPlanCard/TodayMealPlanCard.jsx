import { useState, useEffect, useContext } from "react";
import { Switch } from "@headlessui/react";
import axios from "axios";
import { AuthContext } from "../../providers/AuthProvider";
import moment from "moment-timezone";

export default function TodayMealPlanCard() {
  const { user } = useContext(AuthContext);
  const userId = user?.user?._id;

  const [meals, setMeals] = useState({
    breakfast: { status: false, guests: null },
    lunch: { status: false, guests: null },
    dinner: { status: false, guests: null },
  });

  const [disabledMeals, setDisabledMeals] = useState({
    breakfast: false,
    lunch: false,
    dinner: false,
  });

  const switchStyle = (enabled) =>
    `${enabled ? "bg-green-500" : "bg-gray-300"} 
     relative inline-flex h-6 w-11 items-center rounded-full transition`;

  const circleStyle = (enabled) =>
    `${enabled ? "translate-x-6" : "translate-x-1"} 
     inline-block h-4 w-4 transform rounded-full bg-white transition`;

  const cutoffTimes = {
    breakfast: { cutoffHour: 2 }, // 2:00 AM
    lunch: { cutoffHour: 8 }, // 8:00 AM
    dinner: { cutoffHour: 24 }, // 2:00 PM
  };

  const getBDNow = () => moment().tz("Asia/Dhaka");

  const checkDisabled = () => {
    const now = getBDNow();
    const today = now.clone().startOf("day");

    const updated = {};
    for (const meal in cutoffTimes) {
      const cutoff = today.clone().hour(cutoffTimes[meal].cutoffHour);
      updated[meal] = now.isAfter(cutoff);
    }

    setDisabledMeals(updated);
  };

  const toggleMeal = (meal) => {
    if (disabledMeals[meal]) return;

    setMeals((prev) => ({
      ...prev,
      [meal]: {
        ...prev[meal],
        status: !prev[meal].status,
        guests: !prev[meal].status ? 0 : null,
      },
    }));
  };

  const handleGuestChange = (meal, value) => {
    if (disabledMeals[meal]) return;

    setMeals((prev) => ({
      ...prev,
      [meal]: {
        ...prev[meal],
        guests: value === "" ? null : parseInt(value),
      },
    }));
  };

  const handleSubmit = async () => {
    const result = {};

    for (const meal in meals) {
      if (disabledMeals[meal]) continue; // skip locked meals

      const isOn = meals[meal].status;
      const guests = isOn ? meals[meal].guests || 0 : 0;
      const value = isOn ? 1 + guests : 0;
      const status = isOn ? "pending" : "skipped";

      result[meal] = { status, value, guests };
    }

    try {
      await axios.post("http://localhost:5000/user/submit-today-meal", {
        userId,
        meals: result,
      });
      alert("Meal plan submitted successfully!");
    } catch (error) {
      console.error("Failed to submit meal plan:", error);
      alert("Error submitting meal plan");
    }
  };

  useEffect(() => {
    checkDisabled();
    const fetchMeal = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/user/${userId}/today-meal`
        );
        const data = res.data;

        const newState = {};
        for (const meal in data) {
          const mealData = data[meal];
          newState[meal] = {
            status: mealData.status === "pending",
            guests: mealData.status === "pending" ? mealData.guests : null,
          };
        }
        setMeals(newState);
      } catch (err) {
        console.error("No meal data found for today or error occurred", err);
      }
    };

    fetchMeal();

    const interval = setInterval(checkDisabled, 60 * 1000); // recheck every minute
    return () => clearInterval(interval);
  }, [userId]);

  const getCutoffLabel = (meal) => {
    const hour = cutoffTimes[meal].cutoffHour;
    const formatted = moment({ hour }).format("h A");
    return `Cutoff time: ${formatted} (BDT)`;
  };

  return (
    <div className="w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
      <h2 className="text-xl font-semibold text-center mb-4 text-gray-800">
        🍽️ Today Meal Plan
      </h2>
      <div className="space-y-">
        {["breakfast", "lunch", "dinner"].map((meal) => (
          <div key={meal} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="capitalize text-gray-700 font-medium">
                  {meal}
                </span>
                <div
                  title={
                    disabledMeals[meal]
                      ? getCutoffLabel(meal) + " — cannot change now"
                      : ""
                  }
                >
                  <Switch
                    checked={meals[meal]?.status}
                    onChange={() => toggleMeal(meal)}
                    className={switchStyle(meals[meal]?.status)}
                    disabled={disabledMeals[meal]}
                  >
                    <span className="sr-only">Enable {meal}</span>
                    <span className={circleStyle(meals[meal]?.status)} />
                  </Switch>
                </div>
              </div>
            </div>
            <label className="capitalize text-gray-700 font-medium">
              Guest Meal
            </label>
            <input
              type="number"
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-green-300 disabled:bg-gray-100"
              placeholder="Number of guests"
              value={meals[meal]?.guests ?? ""}
              disabled={!meals[meal]?.status || disabledMeals[meal]}
              onChange={(e) => handleGuestChange(meal, e.target.value)}
              title={
                disabledMeals[meal]
                  ? getCutoffLabel(meal) + " — cannot change now"
                  : ""
              }
            />
            <div className="divider"></div>
          </div>
        ))}
      </div>
      <button
        onClick={handleSubmit}
        disabled={Object.values(disabledMeals).every((val) => val)}
        className={`mt-6 w-full py-2 px-4 rounded-lg transition 
    ${
      Object.values(disabledMeals).every((val) => val)
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-green-600 text-white hover:bg-green-700"
    }
  `}
      >
        Submit
      </button>
    </div>
  );
}
