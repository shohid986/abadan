import { createBrowserRouter } from "react-router-dom";
import Main from "../Layout/Main";
import Home from "../pages/Home/Home/Home";
import Dashboard from "../Layout/Dashboard/Dashboard";
import FoodPlan from "../pages/FoodPlan/FoodPlan";
import Meals from "../pages/Meals/Meals";
import MealsReport from "../pages/MealsReport/MealsReport";
import Menu from "../pages/Menu/Menu";
import Feedback from "../pages/Feedback/Feedback";
import Users from "../pages/Users/Users";
import Login from "../pages/Login/Login";
import Signup from "../pages/Signup/Signup";
import AddMeal from "../pages/AddMeal/AddMeal";
import UserDetails from "../pages/UserDetails/UserDetails";
import ConfirmPayment from "../pages/ConfirmPayment/ConfirmPayment";
import PrivateRoute from "./PrivateRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PrivateRoute><Dashboard></Dashboard></PrivateRoute>,
    children: [
      {
        path: "/dashboard/users",
        element: (
          <PrivateRoute>
            <Users></Users>
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/users/:id",
        element: (
          <PrivateRoute>
            <UserDetails></UserDetails>
          </PrivateRoute>
        ),
        loader: ({ params }) => console.log(params),
      },
      {
        path: "/dashboard/reports",
        element: (
          <PrivateRoute>
            <MealsReport></MealsReport>
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/food-menu",
        element: (
          <PrivateRoute>
            <Menu></Menu>
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/food-plan",
        element: (
          <PrivateRoute>
            <FoodPlan></FoodPlan>
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/feedback",
        element: (
          <PrivateRoute>
            <Feedback></Feedback>
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/confirm-payment",
        element: (
          <PrivateRoute>
            <ConfirmPayment></ConfirmPayment>
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/meal-history",
        element: <PrivateRoute><Home></Home></PrivateRoute>,
      },
     
    ],
  },
   {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/signup",
        element: <Signup></Signup>,
      },
]);
