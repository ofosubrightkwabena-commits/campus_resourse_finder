import { useEffect } from 'react';
import { useRef } from 'react';
import './App.css';
function App(){
    /* const loader = useRef(); */
    const spin = useRef();
    useEffect(()=>{
        /* const animation_1 = loader.current; */
        const animation_2 = spin.current;
        
        function animate() {
            /* if(animation_1) animation_1.style.animationPlayState = 'running'; */
            if(animation_2) animation_2.style.animationPlayState = 'running';
        }
        if(document.readyState == 'loading'){
            document.addEventListener('DOMContentLoaded',animate);
            return ()=> document.removeEventListener('DOMContentLoaded',animate)
        }else{
            animate()
        }

        function onAnimationEnd(){
            window.location.href = '/public/userin.html';
        }
        if(animation_2) animation_2.addEventListener('animationend',onAnimationEnd);
        return ()=>{
            if(animation_2) animation_2.removeEventListener('animationend',onAnimationEnd);
        }
    },[])
    return(
        
            <div className="loader-container" role="region" aria-label="Loading content">
                {/* <h1 ref={loader} className="loader">
                    WIUC
                </h1> */}
                <div className="status-area">
                    <div ref={spin} className="spin" role="status" aria-label="Loading indicator"></div>
                    <p className="status-text">Loading...</p>
                </div>
            </div>
        
    )
}

export default App