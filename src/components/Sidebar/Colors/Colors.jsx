import "./Colors.css"

const Colors = () => {
  return (
    <div className='color'>
     
        <h2 className="sidebar-title color-title">Color</h2>
    
      <div className="sidebar-items">
       <label className="sidebar-label-container">
          <input type="radio" name="test2" />
          <span className="list">All</span>
        </label>
         <label className="sidebar-label-container">
          <input type="radio" name="test2" />
          <span className="list">Black</span>
        </label>
         <label className="sidebar-label-container">
          <input type="radio" name="test2" />
          <span className="list">Blue</span>
        </label>
         <label className="sidebar-label-container">
          <input type="radio" name="test2" />
          <span className="list">Red</span>
        </label>
        <label className="sidebar-label-container">
          <input type="radio" name="test2" />
          <span className="list">Green</span>
        </label>
        
        </div>
        
    </div>
  )
}
export default Colors