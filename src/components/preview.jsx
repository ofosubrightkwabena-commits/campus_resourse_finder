import '/src/components/preview.css'
function Preview({name,size,type}) {
  return (
    <div className="skeleton-card">

      {/* Image placeholder */}
      <div className="skeleton skeleton-image"></div>

      {/* Content section */}
      <div className="skeleton-content">

        {/* Title placeholder */}
        <div className="skeleton skeleton-name">
            {name}
        </div>

        {/* Description placeholders */}
        <div className="skeleton skeleton-size">
            {size}
        </div>
        <div className="skeleton skeleton-type">
            {type}
        </div>

        {/* Button placeholder */}
        <div className="skeleton skeleton-valid"></div>

      </div>

    </div>
  );
}
export default Preview