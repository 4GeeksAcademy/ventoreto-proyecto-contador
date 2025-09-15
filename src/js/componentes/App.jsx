
import React from "react";
import { getState } from "./globalState";
import { DigitBox } from "./DigitBox";
import {ControlPanel} from "./ControlPanel"

export const App = ()=> {
    const state = getState()
   
    return(
       <div className="app-container">
            <h1>Contador de Segundos</h1>
            <div className="counter-container">
                <div className="digit-box">
                   <i className="fa-solid fa-clock"></i>
                </div>
                {state.digits.map((digit,index)=>
                   {
                      return <DigitBox key = {index} digits = {digit}/>   
                       
                   }
            )}    
                
            </div>
            <ControlPanel/>  
          
        </div>
    ) 
}
        

                  
