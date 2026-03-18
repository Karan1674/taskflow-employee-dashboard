import React from 'react'

const FailedTask = ({ task, handleTask }) => {
  return (
    <div className="flex-shrink-0 grid grid-rows-[auto_auto_1fr_auto]  lg:w-[24%] w-[100%]  md:w-[48%] p-5 bg-red-400 rounded-xl">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-500 text-lg px-3 py-1 rounded font-semibold">{task.taskCategory}</h3>
        <h4 className="text-base font-semibold">{task.taskDate}</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold">{task.taskTitle}</h2>
      <p className="text-sm mt-3 break-all">{task.taskDescription}</p>
      <div className=" mt-6 ">
        <button onClick={() => handleTask(task, "failedTask", "activeTask")}
          className="px-4 py-2 bg-red-600  text-white rounded hover:bg-red-700 transition ">
          Retry Task
        </button>
      </div>
    </div>



  )
}

export default FailedTask