import React, { useContext, useEffect, useState } from 'react';
import Login from './components/Auth/Login';
import Employeedashboard from './components/Dashboard/Employeedashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import { AuthContext } from './context/AuthProvider';

const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setloggedInUserData] = useState(null);
  const [userData, setUserData] = useContext(AuthContext);

  useEffect(() => {
    //  localStorage.clear()
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      const { role, data } = JSON.parse(loggedInUser);
      setUser(role);
      setloggedInUserData(data);
    }
  }, []);


  useEffect(() => {
    if (user && userData) {
      if (user === 'admin') {
        const updatedAdmin = userData.admin.find(
          (admin) => admin.id === loggedInUserData.id
        );
        setloggedInUserData(updatedAdmin);
      } else if (user === 'employee') {
        const updatedEmployee = userData.employees.find(
          (employee) => employee.id === loggedInUserData.id
        );
        setloggedInUserData(updatedEmployee);
      }
    }
  }, [userData, user]);




  const handleLogin = ({ email, password }) => {
    if (!email || !password) {
      console.log('Please fill both email and password.');
      return false;
    }

    if (userData) {

      const admin = userData.admin.find(
        (user) => user.email === email && user.password === password
      );
      if (admin) {
        setloggedInUserData(admin);
        console.log('Admin logged in successfully!');
        setUser('admin');
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin', data: admin }));
        return true;
      }


      const employee = userData.employees.find(
        (user) => user.email === email && user.password === password
      );
      if (employee) {
        console.log('Employee logged in successfully!');
        setloggedInUserData(employee);
        setUser('employee');
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }));
        return true;
      }
    }

    // If no match is found
    console.log('Invalid email or password. Please try again.');
    return false;
  };

  return (
    <>

      {user === "admin" && <AdminDashboard changeUser={setUser} data={loggedInUserData} />}
      {user === "employee" && <Employeedashboard changeUser={setUser} data={loggedInUserData} />}
      {user === null && <Login handleLogin={handleLogin} />}

    </>
  );
};

export default App;
