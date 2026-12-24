
export default function SkeletonLoader() {
  return (
    <>
      {Array.from({ length: 12 }).map((element, index) => (
        <div className="recipeCard skeleton" key={index}>
          <div className="skeleton-image"></div>

          <div className="card-body">
            <div className="skeleton-text skeleton-meta"></div>
            <div className="skeleton-text skeleton-title"></div>
            <div className="skeleton-text skeleton-separator"></div>
            <div className="skeleton-text skeleton-info"></div>
            <div className="skeleton-text skeleton-button"></div>
          </div>
        </div>
      ))}
    </>
  )
}
