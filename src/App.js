import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import {BrowserRouter,Routes, Route, Link} from "React-router-dom"
import Getproducts from './components/Getproducts';
// import Addproduct from './components/Addproduct';
// import Signup from './components/Signup';
import Mpesapayment from './components/Mpesapayment';

function App() {
  return (
    <BrowserRouter>
    <h1> Welcome to Sokogarden </h1>
    {/* NAVIGATION */}

    <nav className='m-2'>
      <Link to={"/"} className='btn btn-primary btn-sm mx-2'>Getproducts</Link>
      <Link to={"/addproducts"} className='btn btn-primary btn-sm mx-2'>Addproduct</Link>
      <Link to={"/signup"} className='btn btn-primary btn-sm mx-2'>Signup</Link>
      <Link to={"/signin"} className='btn btn-primary btn-sm mx-2'>Signin</Link>
    </nav>

    <Routes>
      <Route path='/' element={<Getproducts/>} />
      {/* <Route path='/addproducts'  element={<Addproduct/>} /> */}
      {/* <Route path='/signup' element={<Signup/>} /> */}
      {/* <Route path='/signin' element={<Signin/>} /> */}
      <Route path='/makepayments' elements={<Mpesapayment/>} />
    </Routes>

    </BrowserRouter>
    
  );
}

export default App;
