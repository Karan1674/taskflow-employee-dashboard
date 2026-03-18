import React from 'react';

const TaskListNumbers = ({ data }) => {
  return (
    <div className="flex flex-wrap mt-8 justify-between  gap-2 screen">

      <div className="flex flex-col items-center justify-center lg:py-8 py-4  px-5 lg:w-[24%] w-[48%] bg-blue-500 rounded-xl shadow-lg text-white">
        <h2 className="text-4xl font-bold text-center">{data.taskCount.newTask}</h2>
        <h3 className="text-lg font-medium mt-2 text-center">New Task</h3>
      </div>

      <div className="flex flex-col items-center justify-center lg:py-8 py-4 px-5  lg:w-[24%] w-[48%] bg-green-500 rounded-lg shadow-lg text-white">
        <h2 className="text-4xl font-bold text-center">{data.taskCount.completedTask}</h2>
        <h3 className="text-lg font-medium mt-2 text-center">Completed Tasks</h3>
      </div>

      <div className="flex flex-col items-center justify-center lg:py-8 py-4  px-5 lg:w-[24%] w-[48%] bg-yellow-500 rounded-xl shadow-lg text-white">
        <h2 className="text-4xl font-bold text-center">{data.taskCount.activeTask}</h2>
        <h3 className="text-lg font-medium mt-2 text-center">In Progress Task</h3>
      </div>

      <div className="flex flex-col items-center justify-center lg:py-8 py-4  px-5  lg:w-[24%] w-[48%] bg-red-500 rounded-lg shadow-lg text-white">
        <h2 className="text-4xl font-bold text-center">{data.taskCount.failedTask}</h2>
        <h3 className="text-lg font-medium mt-2 text-center">Failed Tasks</h3>
      </div>
    </div>
  );
};

export default TaskListNumbers;
