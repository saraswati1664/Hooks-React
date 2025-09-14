// import './use.css';
// import { useState } from "react";
// function BodyColor(){
//     const [color, setcolor] = useState("black");
//     document.body.className = "color-me";
//     const mybody = document.querySelector('body');
//     mybody.style.backgroundColor = color;
//     return(
//         <>
        
//         <h1>My color is {color}</h1>
//         <button type="button" onClick={() => setcolor("blue")}>Blue</button>
//         <button type="button" onClick={()=> setcolor("chocolate")}>Chocolate</button>
//         <button type="button" on onClick={()=>setcolor("black")}>Black</button>

//         </>
//     )
// }
// export default BodyColor;


// counter

import { useState } from "react";
function Changevalue(){
    let [counter, setcounter] = useState(0);
    function Addvalue(){
        setcounter(counter + 1);
    }
    function Removevalue(){

        setcounter(counter>0 ? counter - 1 : 0);
    }
    return(
        <>
        <h1>Counter Value: {counter}</h1>
        <button onClick={Addvalue}> Add Value </button>
        <button onClick={Removevalue}> Remove Value </button>
        </>
    
    )
}

export default Changevalue;

