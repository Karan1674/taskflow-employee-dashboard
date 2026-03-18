import React from 'react';
import Header from '../../Others/Header';
import CreateTask from '../../Others/CreateTask';
import AllTask from '../../Others/AllTask';

const AdminDashboard = ({data,changeUser}) => {
  return (
    <div className="lg:p-8 bg-gradient-to-br from-blue-50 via-gray-100 to-blue-50 h-[100%] p-2 ">
      <Header data={data} changeUser={changeUser}/>
      <CreateTask/>
      <AllTask/>

    </div>
  );
};

export default AdminDashboard;
