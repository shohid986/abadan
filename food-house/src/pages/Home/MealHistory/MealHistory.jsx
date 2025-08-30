import React from 'react';

const MealHistory = () => {
    return (
        <div>
            <h1 className='text-xl font-semibold'>Meal History</h1>
            <div className="overflow-x-auto rounded-box border border-green-300 bg-base-100 mt-2 mb-4">
  <table className="table text-[#45A180]">
    {/* head */}
    <thead>
      <tr>
        <th>Date</th>
        <th>Breakfast</th>
        <th>Lunch</th>
        <th>Dinner</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
      <tr>
        <th>July 1, 2025</th>
        <td>Yes</td>
        <td>Yes</td>
        <td>No</td>
      </tr>
      {/* row 1 */}
      <tr>
        <th>July 2, 2025</th>
        <td>Yes</td>
        <td>Yes</td>
        <td>No</td>
      </tr>
      {/* row 1 */}
      <tr>
        <th>July 3, 2025</th>
        <td>Yes</td>
        <td>Yes</td>
        <td>No</td>
      </tr>
      {/* row 1 */}
      <tr>
        <th>July 4, 2025</th>
        <td>Yes</td>
        <td>Yes</td>
        <td>No</td>
      </tr>
      {/* row 1 */}
      <tr>
        <th>July 5, 2025</th>
        <td>Yes</td>
        <td>Yes</td>
        <td>No</td>
      </tr>
      {/* row 1 */}
      <tr>
        <th>July 6, 2025</th>
        <td>Yes</td>
        <td>Yes</td>
        <td>No</td>
      </tr>
      {/* row 1 */}
      <tr>
        <th>July 7, 2025</th>
        <td>Yes</td>
        <td>Yes</td>
        <td>No</td>
      </tr>
      {/* row 1 */}
      <tr>
        <th>July 8, 2025</th>
        <td>Yes</td>
        <td>Yes</td>
        <td>No</td>
      </tr>
      {/* row 1 */}
      <tr>
        <th>July 9, 2025</th>
        <td>Yes</td>
        <td>Yes</td>
        <td>No</td>
      </tr>
      {/* row 1 */}
      <tr>
        <th>July 10, 2025</th>
        <td>Yes</td>
        <td>Yes</td>
        <td>No</td>
      </tr>
      
    </tbody>
  </table>
</div>
        </div>
    );
};

export default MealHistory;