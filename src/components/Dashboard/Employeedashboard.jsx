import React from 'react';
import Header from '../../Others/Header';
import TaskListNumbers from '../../Others/TaskListNumbers';
import Tasklist from '../Tasklist/Tasklist';

const Employeedashboard = ({data,changeUser}) => {
  
    return (
        <div className="lg:p-8 bg-gradient-to-r from-blue-50 to-gray-50 p-2">
            <Header data={data} changeUser={changeUser}/>
            <TaskListNumbers data={data}/>
            <Tasklist data={data}/>
        </div>
    );
};

export default Employeedashboard;
