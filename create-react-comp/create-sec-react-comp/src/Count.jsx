import { useState } from "react";

function Count(){
    const [count,setcount] = useState(0);
    return <div id="click">
        <h1>You Clicked ON 0{count} times</h1>
        <button onClick={ ()=> {setcount(count+1)} }>Click go</button>
        <button onClick={ ()=> {setcount(count-1)} }>Click reverse</button>
    </div>
}
export default Count;