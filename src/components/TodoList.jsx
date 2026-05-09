import { useState } from "react";
import Todoltem from "./TodoItem";

function TodoList(props) {
    const activitiesArr = props.activitiesArr;
    const setActivitiesArr = props.setActivitiesArr;

    return (
        <div className="bg-[#BDB4EA] border rounded-md p-2 flex-grow ">
            <h1 className="text-2xl font-medium">Today's Activities</h1>
            {activitiesArr.length===0? <p>You have no activities</p>:""}
            {
                activitiesArr.map(function (item,index) {
                    return <Todoltem item={item} index={index} id={item.id} activitiesArr={activitiesArr} setActivitiesArr={setActivitiesArr}/>    
                })
            }
        </div>
    )
}
export default TodoList;