import React from 'react';
import { setlocalStorage } from '../utils/localStorage';
import { showSuccessToast } from '../utils/showToast';

const Header = ({ data, changeUser }) => {

  const logoutUser = () => {
    
    showSuccessToast(`${JSON.parse(localStorage.getItem("loggedInUser")).data.firstName} successfully logged out`)
    localStorage.setItem("loggedInUser", "");
    changeUser(null)
    // window.location.reload();
  }


  return (
    <div className="flex items-center justify-between bg-gray-800 lg:py-8 lg:px-10 px-4 py-4 rounded-lg shadow-lg">
      <div>
        <h1 className="text-lg text-gray-300">
          Hello
          <br />
          <span className="text-2xl font-semibold text-white">{data.firstName} 👋</span>
        </h1>
      </div>
      <button className="bg-red-600 font-semibold text-white text-lg font-lg px-4 py-2 rounded-lg hover:bg-red-700 transition"
        onClick={logoutUser}
      >
        Logout
      </button>
    </div>
  );
};

export default Header;