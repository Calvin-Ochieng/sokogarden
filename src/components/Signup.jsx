// import React, {useState} from 'react'
// import axios from 'axios'
// const Signup = () => {
//   // initialize the 4 states
//   const [username, setUsername] = useState("")
//   const [Email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const [phone, setPhone] = useState("")
//   return (
//     <div className='row justify-content-center p-4'>
      
//       <div className='col-md-6-card-shadow'>
//         <h1 className='text-center'>Signup</h1>
//         {/* Bind the 3 states */}
//         <h1 className='text-warning'> {Loading} </h1>
//         <h1 className='text-success'> {Success} </h1>
//         <h1 className=''> {Error} </h1>

//       {/* 3 states of loading data */}
//       {/* Loading, error, success */}
      
//       const [Loading, setLoading] = useState("")
//       const [Error, setError] = useState("")
//       const [success, setSuccess] = useState("")

//       {/* function to hundle signup */}
//       {/* a function is going to be async-await */}

//       const handlesignup = async (e) => {
//         e.PreventDefault()
//         setLoading("..please wait..")

//         try {
//           // create an empty envelope to store our data
//           // we will cal that envelope as form data
//           const formdata = new FormData()
//           formdata.append("userName", userName)
//           formdata.append("Email", Email)
//           formdata.append("phone", Phone)
//           formdata.append("password", password)

//           // we need to post the data
//           const response = await axios.post("https//:calvinsokogarden.pythonanywhere.com/api/signup", formdata)
//           setSuccess(response.data.message)
//           setLoading("")

//         } catch (error) {
//           // network error
//           setError(error.message)
//           setLoading()
          
//         }
        
//       }

//         <form action="" onSubmit={Signup}>
//           <input type="text" placeholder='Enter username' className='Form control' onChange={ (e)=> setUsername(e.target.value)}/>
//           <input type="text" placeholder='Enter Email' className='Form control' onChange={ (e) => setEmail(e.target.value)}/>
//           <input type="text" placeholder='Enter Password' className='Form control'onChange={ (e) => setPassword(e.target.value)}/>
//           <input type="number" placeholder='Enter phone' className='Form control' onChange={ (e) => setPhone(e.target.value)}/>


//         </form>

//       </div>


//     </div>
//   )
// }

// export default Signup