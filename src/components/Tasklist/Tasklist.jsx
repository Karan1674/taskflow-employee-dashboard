import React, { useContext } from 'react'
import AcceptTask from './AcceptTask';
import CompleteTask from './CompleteTask';
import NewTask from './NewTask';
import FailedTask from './FailedTask';
import { AuthContext } from '../../context/AuthProvider'
import { showFailureToast, showSuccessToast } from '../../utils/showToast';

const Tasklist = ({ data }) => {

  const [userData, setUserData] = useContext(AuthContext);


  const handleTask = (task, currentStatus, changeStatus) => {
    const updatedEmployees = userData.employees.map((employee) => {
      if (employee.firstName === data.firstName) {
        const updatedTaskCount = {
          ...employee.taskCount,
          [`${changeStatus}`]: employee.taskCount[`${changeStatus}`] + 1,
          [`${currentStatus}`]: employee.taskCount[`${currentStatus}`] > 0 ? employee.taskCount[`${currentStatus}`] - 1 : 0,
        };

        const updatedTasks = employee.tasks.map((t) => {
          if (t.id === task.id) {
            return { ...t, [`${changeStatus}`]: true, [`${currentStatus}`]: false };
          }
          return t;
        });

        return {
          ...employee,
          taskCount: updatedTaskCount,
          tasks: updatedTasks,
        };
      }
      return employee;
    });

    setUserData((prevData) => ({
      ...prevData,
      employees: updatedEmployees,
    }));


    if (currentStatus === 'newTask' && changeStatus === 'activeTask') {
      showSuccessToast(`Task "${task.taskTitle}" accepted!`);
    } else if (currentStatus === 'activeTask' && changeStatus === 'completedTask') {
      showSuccessToast(`Task "${task.taskTitle}" completed!`);
    } else if (currentStatus === 'completedTask' && changeStatus === 'activeTask') {
      showSuccessToast(`Task "${task.taskTitle}" reopened!`);
    } else if (currentStatus === 'failedTask' && changeStatus === 'activeTask') {
      showSuccessToast(`Task "${task.taskTitle}" reoponed!`);
    }else if (currentStatus === 'activeTask' && changeStatus === 'failedTask') {
      showFailureToast(`Task "${task.taskTitle}" failed!`);
    }



  }



  return (
    <div
      id="tasklist"
      className="overflow-x-auto scroll-smooth items-stretch text-white flex  sm:flex-nowrap   justify-start gap-4 flex-wrap w-full mt-5 py-3 rounded-lg "
    >

      {data.tasks.map((task, index) => {
        if (task.activeTask) {
          return <AcceptTask task={task} handleTask={handleTask} key={index} />;
        }
        if (task.newTask) {
          return <NewTask task={task} handleTask={handleTask} key={index} />;
        }
        if (task.completedTask) {
          return <CompleteTask task={task} handleTask={handleTask} key={index} />;
        }
        if (task.failedTask) {
          return <FailedTask task={task} handleTask={handleTask} key={index} />;
        }

      })}



    </div>
  );
}

export default Tasklist;
