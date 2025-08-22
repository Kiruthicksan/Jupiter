import "../Category/Category.css"

const Category = () => {
  return (
    <div>
      <h2 className="sidebar-title">Category</h2>

      <div className="sidebar-items">
        <label className="sidebar-label-container">
          <input type="radio" name="test" />
          <span className="list">All</span>
        </label>
        <label className="sidebar-label-container">
          <input type="radio" name="test" />
          <span className="list">Sneakers</span>
        </label>
        <label className="sidebar-label-container">
          <input type="radio" name="test" />
          <span className="list">Flats</span>
        </label>
        <label className="sidebar-label-container">
          <input type="radio" name="test" />
          <span className="list">Sandals</span>
        </label>
        <label className="sidebar-label-container">
          <input type="radio" name="test" />
          <span className="list">Heels</span>
        </label>
      </div>
    </div>
  )
}
export default Category