import '/src/components/preview.css'
function Preview({name,size,type,imgPrev,message,skeleton,content}) {
  return (
    <>

    {skeleton &&(
      <div className="skeleton-card">
      <div className="skeleton skeleton-image"></div>      
      <div className="skeleton-content">
        <div className="skeleton skeleton-name">
        </div>
        <div className="skeleton skeleton-size">
        </div>
        <div className="skeleton skeleton-type">
        </div>
        <div className="skeleton skeleton-status"></div>
      </div>
    </div>
    )}
    {/* ------------------------------ */}
    {content && (<div className="img-details">
      <div className="img-prev">
        <img src={imgPrev} alt="time table" />
      </div>
      <div className="content">
          <p className='name'>{name}</p>
          <p className='size'>{size}</p>
          <p className="type">{type}</p>
          {/* <div className="status">
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 48 48">
              <path fill="#D50000" d="M24 6C14.1 6 6 14.1 6 24s8.1 18 18 18s18-8.1 18-18S33.9 6 24 6m0 4c3.1 0 6 1.1 8.4 2.8L12.8 32.4C11.1 30 10 27.1 10 24c0-7.7 6.3-14 14-14m0 28c-3.1 0-6-1.1-8.4-2.8l19.6-19.6C36.9 18 38 20.9 38 24c0 7.7-6.3 14-14 14"></path>
            </svg>
            <p>Accepted</p>
          </div> */}
          <p className='message'>{message}</p>
      </div>
    </div>)}
    </>
  )
}
export default Preview