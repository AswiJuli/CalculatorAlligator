import calculator from "./assets/calculatorback.png";
import { useState } from "react";

export default function Calculator(){
    const [display, setDisplay] = useState("");
    const [result, setResult] = useState(0);
    const [currOp, setCurrOp] = useState("");
    function buttonClick(num){
        if(num==="+" || num==="-" || num==="*" || num==="/"){
            setResult(Number(display));
            setDisplay("");
            setCurrOp(num);
        }
        else if(num==="CE"){
            setDisplay("");
        }
        else if(num==="="){
            switch(currOp){
                case "+":
                    setDisplay(String(Number(result) + Number(display)));
                    break;
                case "-":
                    setDisplay(String(Number(result) - Number(display)));
                    break;
                case "/":
                    setDisplay(String(Number(Number(result) / Number(display)).toFixed(3)));
                    break;
                case "*":
                    setDisplay(String(Number(result) * Number(display)));
                    break;
            }
        }
        else{
        setDisplay(prev => prev + num);
        }
    }

    return(
    <div className="calculator">

        <div className="display">
            {display}
        </div>
        
        <button className="number-button" 
        style={{top: "258px", left: "176px"}}
        onClick={() => buttonClick(1)}
        >1</button>

        <button className="number-button" 
        style={{top: "258px", left: "273px"}}
        onClick={() => buttonClick(2)}
        >2</button>

        <button className="number-button" 
        style={{top: "258px", left: "366px"}}
         onClick={() => buttonClick(3)}
        >3</button>

        <button className="number-button" 
        style={{top: "365px", left: "176px"}}
         onClick={() => buttonClick(4)}
        >4</button>

        <button className="number-button" 
        style={{top: "365px", left: "273px"}}
         onClick={() => buttonClick(5)}
        >5</button>

        <button className="number-button" 
        style={{top: "365px", left: "366px"}}
         onClick={() => buttonClick(6)}
        >6</button>

        <button className="number-button" 
        style={{top: "470px", left: "176px"}}
         onClick={() => buttonClick(7)}
        >7</button>

        <button className="number-button" 
        style={{top: "470px", left: "273px"}}
         onClick={() => buttonClick(8)}
        >8</button>

        <button className="number-button" 
        style={{top: "470px", left: "366px"}}
         onClick={() => buttonClick(9)}
        >9</button>

        <button className="number-button2" 
        style={{top: "258px", left: "466px"}}
         onClick={() => buttonClick("=")}
        >=</button>

        <button className="number-button2" 
        style={{top: "494px", left: "466px"}}
        onClick={() => buttonClick("CE")}
        >CE</button>
        
        <button className="number-button2" 
        style={{top: "460px", left: "466px"}}
        onClick={() => buttonClick("+")}
        >+</button>
        
        <button className="number-button2" 
        style={{top: "426px", left: "466px"}}
        onClick={() => buttonClick("-")}
        >-</button>

        <button className="number-button2" 
        style={{top: "399px", left: "466px"}}
        onClick={() => buttonClick("*")}
        >*</button>
        
        <button className="number-button2" 
        style={{top: "365px", left: "466px"}}
        onClick={() => buttonClick("/")}
        >/</button>
        
        
    </div>
    )
}
