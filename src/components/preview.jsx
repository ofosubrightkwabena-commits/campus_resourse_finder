import '/src/components/preview.css'
function Preview({name,size,type}) {
  return (
    <div className="skeleton-card">

      
      <div className="skeleton skeleton-image"></div>

      
      <div className="skeleton-content">

        
        <div className="skeleton skeleton-name">
            {name}
        </div>

        
        <div className="skeleton skeleton-size">
            {size}
        </div>
        <div className="skeleton skeleton-type">
            {type}
        </div>

        
        <div className="skeleton skeleton-valid"></div>

      </div>

    </div>
  );
}
export default Preview