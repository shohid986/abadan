import React from 'react';
import { Link } from 'react-router-dom';

const User = ({user}) => {
    const {_id, name, email, roomNumber, balance} = user;
    return (
        <tr>
                <th>{roomNumber}</th>
                <td>{name}</td>
                <td>{email}</td>
                <td>{balance}</td>
                <td><Link to={`/dashboard/users/${_id}`}><button className='btn-info'>User Details</button></Link></td>
              </tr>
    );
};

export default User;