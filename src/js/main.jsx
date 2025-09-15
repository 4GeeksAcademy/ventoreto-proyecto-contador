import React from "react";
import { createRoot } from 'react-dom/client'
import { setRenderCalback } from "./componentes/globalState";
import { StrictMode } from 'react'
import { App } from './componentes/App';
 import  './componentes/index.css'
let root = createRoot(document.getElementById('root'))
function renderApp(){
    
    root.render(
        <StrictMode>
          <App/>
        </StrictMode>,
      )
}
 setRenderCalback(renderApp)
 renderApp()


