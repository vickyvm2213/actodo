import { useState } from "react";
function AddTodo(props) {
    const activitiesArr = props.activitiesArr;
    const setActivitiesArr = props.setActivitiesArr;

    const [newactivity, setNewActivity] = useState("");

    function handleChange(event) 
    {
        setNewActivity(event.target.value);
    }

    function addActivity()
    {
        setActivitiesArr([...activitiesArr,{id:activitiesArr.length+1,activities:newactivity}])
        setNewActivity("");
    }

    return (
        <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-medium">Manage Activities</h1>
            <div>
                <input  value={newactivity} onChange={handleChange}type="text" className="border border-black bg-transparent p-1" placeholder="Next Activity?" />
                <button onClick={addActivity} className="bg-black text-white p-1 border border-black">Add</button>
            </div>
        </div>
    )
}

export default AddTodo;