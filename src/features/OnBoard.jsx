import { useState } from 'react';
import { useEffect } from 'react';
import { useRef } from 'react';
import Preview from '../components/preview';
import '/src/styles/OnBoard.css';

function OnBoard(){
   let [state,setState] = useState(false);
   let [selectedImg,setSelectedImg] = useState({});
   let [img_prev,setImg_Prev] = useState();
   let [skeleton,setSkeleton] = useState();
   let [content,setContent] = useState();
   let [message,setMessage] = useState();
   const dropzoneref = useRef(null);
   const inputRef = useRef(null);

    function formatSize(bytes){
        const kb = bytes / 1024;
        if (kb < 1024) {
            return `${kb.toFixed(2)} KB`;
        }
        return `${(kb / 1024).toFixed(2)} MB`;
    };

   useEffect(()=>{
    let dropzone = dropzoneref.current;
    let imgInp = inputRef.current;
    let browseBtn = document.getElementById('browsebtn');

    /* DragEvents */

    dropzone.addEventListener('dragenter',(event)=>{
        event.preventDefault();
        dropzone.classList.add('dp');
        setState(true);
    })
    dropzone.addEventListener('dragover',(event)=>{
        event.preventDefault();
        dropzone.classList.add('dp');
        setState(true);
    })
    dropzone.addEventListener('dragleave',(event)=>{
        event.preventDefault();
        dropzone.classList.remove('dp');
        setState(false);
    })

    /* --------------------------------- */

    /* imagePreview object */

    function objectUrl(details){
        const imageURL = URL.createObjectURL(details);
        setImg_Prev(imageURL)
    }

    /* ----------------------------- */

    function skeletonTimer(){
        setSkeleton(true);
        setContent(false);
            setTimeout(()=>{
                setSkeleton(false);
                setContent(true);
            },5000)
    }

    /* image file validation */

    function validateFile(imgDetails){
        const allowedTypes = ['image/png','image/jpg','image/jpeg','image/pdf'];
        const maxSize = 1 * 1024 * 1024;
        if(!allowedTypes.includes(imgDetails.type) && imgDetails.size > maxSize){
            setMessage("Rejected: Invalid file type, large file size");
            setSelectedImg(imgDetails);
            objectUrl(imgDetails);
            skeletonTimer();
        }else if(!allowedTypes.includes(imgDetails.type)){
            setMessage("Rejected: Invalid file type");
            setSelectedImg(imgDetails);
            objectUrl(imgDetails);
            skeletonTimer();
        }else if(imgDetails.size > maxSize){
            setMessage("Rejected: Large file size");
            setSelectedImg(imgDetails);
            objectUrl(imgDetails);
            skeletonTimer();
        }else{
            setMessage("Accepted File");
            setSelectedImg(imgDetails);
            objectUrl(imgDetails);
            skeletonTimer();
        }
    }

    /* --------------------------------------------- */
    
    /* Drop Event Handler */

    function dragDropHandler(event){
        event.preventDefault();
        setSelectedImg(null);
        /* setImg_Prev(null); */
        const droppedFile = event.dataTransfer.files[0];
        validateFile(droppedFile);
    }
    dropzone.addEventListener('drop',dragDropHandler);

    /* ------------------------------------------------ */

    /* File Brower Handler */

    function handleBrowse(){
        imgInp.click();
    }
    browseBtn.addEventListener('click',handleBrowse);
    function imageInput(){
        setSelectedImg(null);
        /* setImg_Prev(null); */
        const selectedFile = event.target.files[0];
        validateFile(selectedFile);
    }
    imgInp.addEventListener('change',imageInput);

    /* ---------------------------------------------- */

    /* useEffect CLEANUP  */
    
    return ()=>{
        dropzone.removeEventListener('drop',dragDropHandler);
        imgInp.removeEventListener('change',imageInput);
        browseBtn.removeEventListener('click',handleBrowse);
        dropzone.removeEventListener('dragenter',(event)=>{
            event.preventDefault();
            dropzone.classList.add('dp');
            setState(true);
        })
        dropzone.removeEventListener('dragover',(event)=>{
            event.preventDefault();
            dropzone.classList.add('dp');
            setState(true);
        })
        dropzone.removeEventListener('dragleave',(event)=>{
            event.preventDefault();
            dropzone.classList.remove('dp');
            setState(false);
        })
        URL.revokeObjectURL(img_prev);
        clearTimeout(()=>{
                setSkeleton(false);
            },3000)
    }

   },[img_prev])
    return(
        <>
        <div id="container">
            <div id="instruction_1">
                <h2>Image upload</h2>
                <p id="accepted_formats">PNG, JPEG, JPG, PDF - up to 5kb per file</p>
            </div>
            <div ref={dropzoneref} className="dropzone">
                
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
                <button type="button" id='browsebtn'>Browse files</button>
                <form action="">
                    <input ref={inputRef} className='file_input' type="file" name="" id="" accept='image/png, image/jpeg, image/jpg, image/pdf' hidden />
                </form>

            </div>
            <button className='submit' type="button">Submit image</button>
        </div>
        <Preview name={selectedImg.name} size={formatSize(selectedImg.size)} type={selectedImg.type} imgPrev={img_prev} message={message} skeleton={skeleton} content={content}/>
        </>
    )
}
export default OnBoard