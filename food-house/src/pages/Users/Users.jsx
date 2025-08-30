import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import User from "../User/User";
import UsersSearch from '../../components/UsersSearch/UsersSearch';
import Navbar from "../shared/Navbar/Navbar";

const Users = () => {
  const [users, setUsers] = useState([]);
  // const [query, setQuery] = useState('');
  //  const [results, setResults] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:5000/users")
      // axios.get("http://localhost:5000/users", {
      //     headers: { Authorization: localStorage.getItem("token") },
      //   })
      .then((res) => setUsers(res.data));
  }, []);

// const handleSearch = ()=>{
//   console.log(query.length)

// if (query.length > 0) {
//           fetch(`http://localhost:5000/users/search?q=${query}`)
//             .then(res => res.json())
//             .then(data => setResults(data));
//         } else {
//           setResults([]);
//         }

// }



  console.log(users);
  // console.log(results)
    // useEffect(() => {
    //   const delayDebounce = setTimeout(() => {
    //     if (query.length > 0) {
    //       fetch(`http://localhost:5000/users/search?q=${query}`)
    //         .then(res => res.json())
    //         .then(data => setResults(data));
    //     } else {
    //       setResults([]);
    //     }
    //   }, 300); // debounce 300ms
  
    //   return () => clearTimeout(delayDebounce);
    // }, [query]);
  return (
    <div>
      <Navbar></Navbar>
      {/* <div className='my-10 flex'><UsersSearch 
        setQuery={setQuery}
        query={query}
        setUsers={setUsers}
        users={users}
      ></UsersSearch>
      <button onClick={handleSearch} className="btn btn-accent"><FaSearch /></button>
      </div> */}
      <div>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>Room Number</th>
                <th>Name</th>
                <th>Email Id</th>
                <th>Balance</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, idx) => (
                <User
                key={idx}
                  user={user}
                  idx={idx}
                ></User>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
