import React, { useEffect, useState } from "react";
import axios from "axios";
import { Tab } from "@headlessui/react";

const mealTypes = ["breakfast", "lunch", "dinner"];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function MealsReport() {
  const [selectedMeal, setSelectedMeal] = useState("breakfast");
  const [reportData, setReportData] = useState({ served: [], pending: [], totalList: [] });
  const [loading, setLoading] = useState(false);
  const [activeGroup, setActiveGroup] = useState("total");

  const fetchReport = async (meal) => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/report?meal=${meal}`);
      setReportData(res.data);
      console.log(res.data)
    } catch (err) {
      console.error("Failed to fetch report:", err);
    } finally {
      setLoading(false);
    }
  };

  const confirmMeal = async (mealId) => {
    try {
      await axios.patch(`http://localhost:5000/report/confirm/${mealId}`, {
        mealType: selectedMeal,
      });
      fetchReport(selectedMeal);
    } catch (err) {
      console.error("Failed to confirm meal:", err);
    }
  };

  useEffect(() => {
    fetchReport(selectedMeal);
  }, [selectedMeal]);

  const renderGroup = () => {
    const users =
      activeGroup === "total"
        ? reportData.totalList
        : activeGroup === "served"
        ? reportData.served
        : reportData.pending;

    return users?.map((u) => (
      <li
        key={u._id}
        className="flex justify-between items-center bg-white border rounded p-2"
      >
        <span>
          {u.name}
          {u.guest > 0 && (
            <span className="ml-2 text-sm text-purple-600 font-semibold">
              (+{u.guest} guest{u.guest > 1 ? "s" : ""})
            </span>
          )}
        </span>
        {activeGroup === "pending" && (
          <button
            onClick={() => confirmMeal(u.mealId)}
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
          >
            Confirm
          </button>
        )}
      </li>
    ));
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Meals Report</h2>

      <Tab.Group
        selectedIndex={mealTypes.indexOf(selectedMeal)}
        onChange={(index) => setSelectedMeal(mealTypes[index])}
      >
        <Tab.List className="flex gap-2 mb-4">
          {mealTypes.map((meal) => (
            <Tab
              key={meal}
              className={({ selected }) =>
                cn(
                  "px-4 py-2 rounded-md font-medium focus:outline-none",
                  selected
                    ? "bg-green-600 text-white"
                    : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                )
              }
            >
              {meal.charAt(0).toUpperCase() + meal.slice(1)}
            </Tab>
          ))}
        </Tab.List>

        <Tab.Panels>
          <Tab.Panel>
            <MealStats
              loading={loading}
              data={reportData}
              onGroupClick={setActiveGroup}
              renderGroup={renderGroup}
              activeGroup={activeGroup}
            />
          </Tab.Panel>
          <Tab.Panel>
            <MealStats
              loading={loading}
              data={reportData}
              onGroupClick={setActiveGroup}
              renderGroup={renderGroup}
              activeGroup={activeGroup}
            />
          </Tab.Panel>
          <Tab.Panel>
            <MealStats
              loading={loading}
              data={reportData}
              onGroupClick={setActiveGroup}
              renderGroup={renderGroup}
              activeGroup={activeGroup}
            />
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
}

function MealStats({ loading, data, onGroupClick, renderGroup, activeGroup }) {
  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div
          className="bg-purple-100 p-4 rounded-xl text-center shadow-sm cursor-pointer hover:bg-purple-200"
          onClick={() => onGroupClick("total")}
        >
          <h3 className="text-lg font-semibold">Total Users</h3>
          <p className="text-xl">{data?.totalList?.length || 0} members</p>
        </div>
        <div
          className="bg-green-100 p-4 rounded-xl text-center shadow-sm cursor-pointer hover:bg-green-200"
          onClick={() => onGroupClick("served")}
        >
          <h3 className="text-lg font-semibold">Served Meals</h3>
          <p className="text-xl">{data?.served?.length || 0} served</p>
        </div>
        <div
          className="bg-yellow-100 p-4 rounded-xl text-center shadow-sm cursor-pointer hover:bg-yellow-200"
          onClick={() => onGroupClick("pending")}
        >
          <h3 className="text-lg font-semibold">Pending Confirmations</h3>
          <p className="text-xl">{data?.pending?.length || 0}</p>
        </div>
      </div>

      <div>
        <h4 className="font-bold mb-2">
          {activeGroup === "total"
            ? "👥 All Users with Meals Today:"
            : activeGroup === "served"
            ? "✅ Confirmed Meals:"
            : "⏳ Pending Confirmations:"}
        </h4>
        <ul className="space-y-2">{renderGroup()}</ul>
      </div>
    </div>
  );
}
