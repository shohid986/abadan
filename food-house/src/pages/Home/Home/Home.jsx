import React, { useContext } from "react";
import 'react-calendar/dist/Calendar.css';
import CalenderComponents from "../../../components/CalenderComponents/CalenderComponents";
import MealHistory from "../MealHistory/MealHistory";
import { AuthContext } from "../../../providers/AuthProvider";

const Home = () => {
const {user} = useContext(AuthContext)
  
  return (
    <div className="w-10/12 mx-auto">
      

      <h1 className="text-3xl font-semibold mt-5">Welcome {user?.user?.name} </h1>
      <div>
        {/* <Calendar /> */}
        <div className="flex items-center justify-center">
          <CalenderComponents></CalenderComponents>
      </div>
      <div>
        <MealHistory></MealHistory>
      </div>
      </div>
    </div>
  );
};

export default Home;
