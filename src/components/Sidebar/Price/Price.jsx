import '../Price/Price.css'

const Price = () => {
  return (
    <div className='price'>
     
        <h2 className="sidebar-title price-title">Price</h2>
    
      <div className="sidebar-items">
       <label className="sidebar-label-container">
          <input type="radio" name="test2" />
          <span className="list">₹ 500 - 1000</span>
        </label>
         <label className="sidebar-label-container">
          <input type="radio" name="test2" />
          <span className="list">₹1000 - 2000</span>
        </label>
         <label className="sidebar-label-container">
          <input type="radio" name="test2" />
          <span className="list">₹2000 - 2500</span>
        </label>
         <label className="sidebar-label-container">
          <input type="radio" name="test2" />
          <span className="list">₹2500+</span>
        </label>
        
        </div>
        
    </div>
  )
}
export default Price