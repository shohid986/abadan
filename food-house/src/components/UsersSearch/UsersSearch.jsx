import React from 'react';
import { useEffect } from 'react';

const UsersSearch = ({setQuery,query, setUsers}) => {
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (query.length > 0) {
        fetch(`http://localhost:5000/users/search?q=${query}`)
          .then(res => res.json())
          .then(data => setUsers(data));
      } else {
        setUsers([]);
      }
    }, 300); // debounce 300ms

    return () => clearTimeout(delayDebounce);
  }, [query]);

  return (
    <div>
      <input
        type="text"
        placeholder="Search users..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-2 rounded"
      />
    </div>
  );
}

export default UsersSearch;