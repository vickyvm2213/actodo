import TodoList from "./TodoList";
import AddTodo from "./AddTodo";
import { useState } from "react";

function TodoContainer() {


    const [activitiesArr, setActivitiesArr] = useState([
        {
            id: 1,
            activities: "Go for a walk"
        },

        {
            id: 2,
            activities: "Have Breakfast"
        },
        {
            id: 3,
            activities: "Take a Shower"
        }
    ]);


    return (
        <div>
            <div className="flex gap-5 flex-wrap">
                <AddTodo activitiesArr={activitiesArr} setActivitiesArr={setActivitiesArr} />
                <TodoList  activitiesArr={activitiesArr} setActivitiesArr={setActivitiesArr}/>
            </div>
        </div>
    )

}

export default TodoContainer;