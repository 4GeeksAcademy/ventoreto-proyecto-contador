let globalState = {
    digits : [0,0,0,0,0,0],
    isRunning : false,
    intervalId: null
}

let renderCallback = null;

// se establece callback que va a renderizar
export function setRenderCalback (callback){
    renderCallback = callback
}

export function getState(){
    return {...globalState}
}

export function incrementCounter(){
    const newdigits = [...globalState.digits]
    let i = newdigits.length - 1
    newdigits[i] += 1;
    while(i >= 0 && newdigits[i] === 10){
        newdigits[i] = 0
        i -= 1
        if(i >=0){
            newdigits[i] +=1
        }
    }
     globalState.digits = newdigits; 
    if(renderCallback){
        renderCallback()
    }
}

export function startCounter(){
    if(!globalState.isRunning){
        globalState.isRunning = true;
        globalState.intervalId= setInterval(incrementCounter,1000)
        if(renderCallback){
            renderCallback()
        }    
    }    
}

export function stopCounter(){
    if(globalState.isRunning){
        globalState.isRunning = false;
        clearInterval(globalState.intervalId)
        if(renderCallback){
            renderCallback()
        }    
    }    
}   

export function resetCounter(){
    stopCounter()
    globalState.digits = [0,0,0,0,0,0]
    if(renderCallback){
        renderCallback()
    }
}