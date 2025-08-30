import React from "react";
import CalenderComponents from "../../components/CalenderComponents/CalenderComponents";
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../../providers/AuthProvider";
import { useState } from "react";
import { useForm } from "react-hook-form";
import TodayMealPlanCard from "../../components/TodayMealPlanCard/TodayMealPlanCard";

const FoodPlan = () => {
  const { user } = useContext(AuthContext);
  const userId = user?.user?._id;

  const pref = user?.user?.mealPreference;
  console.log(pref);

  const [showSuccess, setShowSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
    watch,
  } = useForm({
    // defaultValues: { pref },
    mode: "onSubmit", // Validate only on form submission
  });

  const onSubmit = async (data) => {
    const mealPreference = {
      breakfast: {
        status: data.breakfast,
        guests: data.breakfastGuests || null,
      },
      lunch: {
        status: data.lunch,
        guests: data.lunchGuests || null,
      },
      dinner: {
        status: data.dinner,
        guests: data.dinnerGuests || null,
      },
    };

    console.log("Meal Preferences:", mealPreference);

    try {
      const res = await axios.patch(
        "http://localhost:5000/update/meal-preference",
        {
          userId,
          mealPreference,
        }
      );
      alert("Meal preference updated successfully");
      console.log(res.data);
      setShowSuccess(true);
    } catch (error) {
      alert("Meal preference update failed");
      console.error(error);
    }

    setTimeout(() => setShowSuccess(false), 3000);
  };

  const meals = ["breakfast", "lunch", "dinner"];
  const mealLabels = {
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4 flex-col">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-2xl font-bold mb-6">
            Meal Preferences
          </h2>

          <form onSubmit={handleSubmit(onSubmit)}>
            {meals.map((meal) => {
              const defaultStatus = pref?.[meal]?.status || "off";
              const defaultGuests = pref?.[meal]?.guests;

              return (
                <div key={meal} className="form-control mb-6">
                  {/* Meal Dropdown */}
                  <label className="label">
                    <span className="label-text font-medium">
                      {mealLabels[meal]}
                    </span>
                  </label>
                  <select
                    className={`select select-bordered w-full ${
                      errors[meal] ? "select-error" : ""
                    }`}
                    defaultValue={defaultStatus}
                    {...register(meal, {
                      required: `Please select a ${meal} option`,
                      validate: (value) =>
                        ["on", "off"].includes(value) || "Invalid option",
                    })}
                  >
                    <option value="off">Off</option>
                    <option value="on">On</option>
                  </select>
                  {isSubmitted && errors[meal] && (
                    <label className="label">
                      <span className="label-text-alt text-error">
                        {errors[meal]?.message}
                      </span>
                    </label>
                  )}

                  {/* Optional Guest Input */}
                  {watch(meal) === "on" && (
                    <div className="mt-2">
                      <label className="label">
                        <span className="label-text">
                          How many guests for {meal}?
                        </span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        defaultValue={
                          typeof defaultGuests === "number" ? defaultGuests : ""
                        }
                        placeholder="Leave empty if none"
                        className={`input input-bordered w-full ${
                          errors[`${meal}Guests`] ? "input-error" : ""
                        }`}
                        {...register(`${meal}Guests`, {
                          min: { value: 0, message: "Minimum is 0" },
                          valueAsNumber: true,
                        })}
                      />
                      {isSubmitted && errors[`${meal}Guests`] && (
                        <label className="label">
                          <span className="label-text-alt text-error">
                            {errors[`${meal}Guests`]?.message}
                          </span>
                        </label>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Submit */}
            <div className="form-control mt-6">
              <button type="submit" className="btn btn-primary w-full">
                Save Preferences
              </button>
            </div>
          </form>

          {/* Submission Confirmation */}
          {showSuccess && (
            <div className="alert alert-success mt-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-current shrink-0 h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Preferences saved! Check console for details.</span>
            </div>
          )}

          {/* Error Summary */}
          {isSubmitted &&
            (errors.breakfast || errors.lunch || errors.dinner) && (
              <div className="alert alert-error mt-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-current shrink-0 h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Please fix the errors before submitting</span>
              </div>
            )}
        </div>
      </div>
      <TodayMealPlanCard />
    </div>
  );
};

export default FoodPlan;
