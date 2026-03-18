import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthProvider';
import { showErrorToast, showSuccessToast } from '../utils/showToast';


const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext);

    const [formData, setFormData] = useState({
        taskTitle: '',
        taskDate: '',
        taskCategory: '',
        taskDescription: '',
    });

    const [assignTo, setassignTo] = useState('')

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [id]: value,
        }));
    };

    const submitHandler = (e) => {
        e.preventDefault();
        const updatedFormData = {
            ...formData,
            activeTask: false,
            newTask: true,
            completedTask: false,
            failedTask: false,
        };

        const data = userData.employees;
        let userFound = false;

        data.forEach(element => {
            if (element.firstName === assignTo) {
                element.tasks.push(updatedFormData);
                element.taskCount.newTask = element.taskCount.newTask + 1;
                userFound = true;
            }
        });

        if (userFound) {
            setUserData((prevData) => ({
                ...prevData,
                employees: data,
            }));
            showSuccessToast('Task created successfully!');
            setFormData({
                taskTitle: '',
                taskDate: '',
                taskCategory: '',
                taskDescription: '',
            });
    
            setassignTo("");
        }
        else {

            showErrorToast('Employee not found. Please check the name.');
        }

        // localStorage.setItem("employees",JSON.stringify(data));

    };

    return (
        <div className="mt-5 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">🌟 Create a New Task</h2>
            <form
                className="space-y-8 lg:flex lg:space-y-0 lg:gap-8"
                onSubmit={submitHandler}
            >
    
                <div className="flex-1 space-y-2">
                    <div>
                        <label
                            htmlFor="taskTitle"
                            className="block text-lg font-medium text-gray-700 mb-2"
                        >
                            Task Title
                        </label>
                        <input
                            type="text"
                            id="taskTitle"
                            value={formData.taskTitle}
                            onChange={handleInputChange}
                            placeholder="Enter task title"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-gray-800 focus:border-gray-800 outline-none placeholder-gray-400"
                            required
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="taskDate"
                            className="block text-lg font-medium text-gray-700 mb-2"
                        >
                            Date
                        </label>
                        <input
                            type="date"
                            id="taskDate"
                            value={formData.taskDate}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-gray-800 focus:border-gray-800 outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="assignTo"
                            className="block text-lg font-medium text-gray-700 mb-2"
                        >
                            Assign To
                        </label>
                        <input
                            type="text"
                            id="assignTo"
                            value={assignTo}
                            onChange={(e) => { setassignTo(e.target.value) }}
                            placeholder="Employee name"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-gray-800 focus:border-gray-800 outline-none placeholder-gray-400"
                            required
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="category"
                            className="block text-lg font-medium text-gray-700 mb-2"
                        >
                            Category
                        </label>
                        <input
                            type="text"
                            id="taskCategory"
                            value={formData.taskCategory}
                            onChange={handleInputChange}
                            placeholder="Design, Development, etc."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-gray-800 focus:border-gray-800 outline-none placeholder-gray-400"
                            required
                        />
                    </div>
                </div>

              
                <div className="flex-1 space-y-6">
                    <div>
                        <label
                            htmlFor="description"
                            className="block text-lg font-medium text-gray-700 mb-2"
                        >
                            Description
                        </label>
                        <textarea
                            id="taskDescription"
                            value={formData.taskDescription}
                            onChange={handleInputChange}
                            rows="5"
                            placeholder="Provide detailed task information..."
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-gray-800 focus:border-gray-800 outline-none placeholder-gray-400"
                        ></textarea>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="w-full bg-gray-800 text-white font-semibold py-3 rounded-lg hover:opacity-90 focus:ring-2 focus:ring-blue-300"
                        >
                            🚀 Create Task
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default CreateTask;
