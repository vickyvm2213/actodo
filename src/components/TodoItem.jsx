function Todoltem(props) {
    const activitiesArr = props.activitiesArr;
    const setActivitiesArr = props.setActivitiesArr;

    function handleDelete(deleteid) 
    {
        var temparr = activitiesArr.filter(function(item){
           if (item.id === deleteid)
           {
            return false;
           }
           else
           {
            return true;
           }
        })
        setActivitiesArr(temparr);

    }

    return (
        <div className="flex justify-between">
            <p>{props.index + 1}. {props.item.activities}</p>
            <button className="text-red-500" onClick={()=>{handleDelete(props.id)}} >Delete</button>
        </div>
    )

}
export default Todoltem;
