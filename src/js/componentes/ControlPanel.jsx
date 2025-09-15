import React from "react";
import { startCounter, stopCounter, resetCounter, getState } from "./globalState";
export const ControlPanel = ()=> {
   const state = getState()
   return(
       <div className="control">
           <button onClick={startCounter} disabled = {state.isRunning}>
                Iniciar
           </button>
           <button onClick={stopCounter} disabled = {!state.isRunning}>
                Detener
           </button>
           <button onClick={resetCounter}>
                Reiniciar
           </button>     
       </div> 
   )
}