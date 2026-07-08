import { useState } from 'react'
import { useEffect } from 'react';
import { useRef } from 'react';
import '/src/styles/OnBoard.css';

function OnBoard(){
   let [state,setState] = useState(false);
   /* let [dropImg,setDropImg] = useState(); */
   const dropzoneref = useRef(null);
   const inputRef = useRef(null);
   
   function handleDragEnter(event){
    event.preventDefault();
    dropzoneref.current.classList.add('dp');
    setState(true);
   }
   function handleDragOver(event){
    event.preventDefault();
    setState(true);
   }
   function handleDragLeave(event){
    event.preventDefault();
    dropzoneref.current.classList.remove('dp');
    setState(false);
   }

   useEffect(()=>{
    const allowedTypes = ['image/png','image/jpeg','image/jpg','image/pdf']; 
    function validateImg(imgDetails){
        if(!allowedTypes.includes(imgDetails.ftype)){
            /* logging error to the console for now */
            console.error("Invalid file type");
        }
    }
    dropzoneref.current.addEventListener('drop',(event)=>{
        event.preventDefault();
        let dropedFile = event.dataTransfer.files[0];
        let imgDetails = {
            name: dropedFile.name,
            size: dropedFile.size,
            ftype: dropedFile.type
        }
        validateImg(imgDetails);
    })
    
   },[])

    return(
        <div id="container">
            <div id="instruction_1">
                <h2>Image upload</h2>
                <p id="accepted_formats">PNG, JPEG, JPG, PDF - up to 5kb per file</p>
            </div>
            <div ref={dropzoneref} onDragOver={handleDragOver} onDragEnter={handleDragEnter} onDragLeave={handleDragLeave} className="dropzone">
                
                <div className={`svg ${state ? 'svgbg':''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 48 48">
                        <g className={state ? "svgst":""} fill="none" stroke="#808080" strokeLinecap="round" strokeLinejoin="round" strokeWidth={4}>
                            <path d="M24.008 41L24 23m16.518 11.316A9.21 9.21 0 0 0 44 24c-1.213-3.83-4.93-5.929-8.947-5.925h-2.321a14.737 14.737 0 1 0-25.31 13.429"></path>
                            <path d="M30.364 27.636L24 21.272l-6.364 6.364"></path>
                        </g>
                    </svg>
                </div>
                <div id="text_area">
                    <p id='instruction_2'>Drag & drop image here</p>
                    <p id="e">or</p>
                </div>
                <button type="button">Browse files</button>
                <form action="">
                    <input ref={inputRef} className='file_input' type="file" name="" id="" accept='image/png, image/jpeg, image/jpg, image/pdf' hidden />
                </form>

            </div>
            <button className='submit' type="button">Submit image</button>
        </div>
    )
}
export default OnBoard