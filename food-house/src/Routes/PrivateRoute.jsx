import { Navigate} from "react-router";
import { useContext } from "react";
import { AuthContext } from "../providers/AuthProvider";


const PrivateRoute = ({ children }) => {

    const { user } = useContext(AuthContext);

    if (user) {
        return children;
    }
    return <Navigate to="/login" ></Navigate>
};

export default PrivateRoute;