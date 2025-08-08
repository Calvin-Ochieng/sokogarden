import React,{useState, useEffect} from 'react'
import axios from 'axios'
const Getproducts = () => {
  // INITIALIZE THE 3 STATES FOR GETTING DATA
  const[loading, setLoading]= useState("")
  const[products, setProducts]= useState([])
  const[error, setError]= useState("")

  // function to get products
const getProducts = async () =>{
setLoading("Please Wait...")

try {
  
  
} catch (error) {
  const response = await axios.get("https//:calvinsokogarden.pythonanywhere.com/api/get_products_details")
  setProducts(response.data)
  setLoading("")
  setError(error.message)
  
}
}

// call the function
useEffect(
  ()=>{

  } , []
)

  return (
    <div>
{/* we will have a search filter */}
<div className='row justify-content-center'>
<input type="text" placeholder='Search Product...'  className='form-control'/>
</div>

{/* we will design a single item/product */}



{/* we will map our products here */}
{products.map ((product,index) =>(




<section className="row">
<div className="col-md-3 card shadow mt-2">
<img src="" alt="" />
<h3>Products Name</h3>
<p>Product Description</p>
<b>Product cost</b><br />
<button className='btn btn-primary w-100 mb-2'>Add to cart</button>
<button className='btn btn-dark w-100 mb-2'>Purchase Now</button>

</div>

</section>
))  }

    </div>
  )
}

export default Getproducts