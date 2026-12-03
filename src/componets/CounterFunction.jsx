import { useState } from "react";

export default function Counter(){
const[state,setState] = useState(0);

function add(){
    setState(state+1);
}
function sub(){
    setState(state-1);
}

function reset(){
    setState(0);
}

    return (<>
    <h1>Counter using functional component</h1>
    <h4>Count:{state}</h4>
    <button onClick={add}>add</button>
    <button onClick={sub}>reduce</button>
    <button onClick={reset}> reset</button>
    </>)
}