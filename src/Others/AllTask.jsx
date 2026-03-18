import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthProvider';

const AllTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

  return (
    <div className="p-2 mt-6  flex flex-col">

      <h1 className="text-3xl font-bold text-gray-800 mb-4">All Tasks</h1>

      <div className="space-y-2 flex flex-col ">

        <div className="bg-gray-800 p-6 rounded-lg shadow-md flex items-center">
          <div className="grid grid-cols-2 sm:grid-cols-[2fr_1fr_1fr_1fr_1fr] w-full gap-4">
            <h2 className="text-xl sm:text-start text-center col-span-2 sm:col-span-1 font-semibold text-white">Employee Name</h2>
            <h5 className="text-lg bg-blue-500 px-3 py-1 rounded text-white  text-center">New Task</h5>
            <h5 className="text-lg bg-yellow-500 px-3 py-1 rounded text-white  text-center">Active Task</h5>
            <h5 className="text-lg bg-green-500 px-3 py-1 rounded text-white  text-center">Completed Task</h5>
            <h5 className="text-lg bg-red-500 px-3 py-1 rounded text-white  text-center">Failed Task</h5>
          </div>
        </div>


        {/* <div className=" h-[46vh] scroll-smooth overflow-auto flex flex-col gap-2 bg-gray-100 rounded-lg">
          {authData.employees.map((employee) => (
            <div key={employee.id} className="bg-blue-600 p-6 rounded-lg shadow-md">
              <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] w-full gap-4">
                <h2 className="text-xl font-semibold text-white">{employee.firstName}</h2>
                <h5 className="text-lg font-medium bg-blue-500 px-3 py-1 rounded text-white text-center">
                  {employee.taskCount.newTask}
                </h5>
                <h5 className="text-lg font-medium bg-yellow-500 px-3 py-1 rounded text-white text-center">
                  {employee.taskCount.active}
                </h5>
                <h5 className="text-lg font-medium bg-green-500 px-3 py-1 rounded text-white text-center">
                  {employee.taskCount.completedTask}
                </h5>
                <h5 className="text-lg font-medium bg-red-500 px-3 py-1 rounded text-white text-center">
                  {employee.taskCount.failedTask}
                </h5>
              </div>
            </div>
          ))}
        </div> */}



        <div className=" h-[46vh] scroll-smooth overflow-auto flex flex-col gap-2 bg-gray-100 rounded-lg ">
          {userData.employees.map((employee) => (
            <div key={employee.id} className="border-2 bg-white border-opacity-50 border-gray-800 p-6 rounded-lg shadow-md">
              <div className="grid grid-cols-2 sm:grid-cols-[2fr_1fr_1fr_1fr_1fr] w-full gap-4">
                <h2 className="text-xl sm:text-start text-center col-span-2 sm:col-span-1 font-semibold text-gray-800">{employee.firstName}</h2>
                <h5 className="text-xl text-blue-500 px-3 py-1 rounded  text-center font-bold">
                  {employee.taskCount.newTask}
                </h5>
                <h5 className="text-xl text-yellow-500 px-3 py-1 rounded  text-center font-bold">
                  {employee.taskCount.activeTask}
                </h5>
                <h5 className="text-xl text-green-500 px-3 py-1 rounded  text-center font-bold">
                  {employee.taskCount.completedTask}
                </h5>
                <h5 className="text-xl text-red-500 px-3 py-1 rounded  text-center font-bold">
                  {employee.taskCount.failedTask}
                </h5>
              </div>
            </div>
          ))}
        </div>




      </div>
    </div>
  );
};

export default AllTask;
