import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './App.css';
import './SoleStreet.css'
import SampleFunction from './components/SampleFunction';
import SampleProps from './components/SampleProps';
import Movies from './components/Movies';
import MovieEx from './components/MovieEx';
import Cars from './components/Cars';
import Products from './components/Products';
import Product from './components/Product';
import SampleClass from './components/SampleClass';
import StyleExample from './components/StyleExample';
import ModuleCSSExample from './components/ModuleCSS/ModuleCSSExample';
import Navbar from './SoleStreet/Navbar';
import Footer from './SoleStreet/Footer';
import Hero from './SoleStreet/Hero';
import About from './SoleStreet/About';
import AllProducts from './SoleStreet/AllProducts';
import ProductDetails from './SoleStreet/ProductDetails';
import Contact from './SoleStreet/Contact';
import Routing from './SoleStreet/Routing';
import NoPage from './SoleStreet/NoPage';
import StateExample from './components/StateExample';
import LifeCycleMethods from './components/LifeCycleMethods';
import UnMounting  from './components/UnMounting';
// import Welcome from './components/Welcome';
import UserData from './components/CRUDClass/UserData';
import AddStudent from './components/CRUDClass/AddStudent';
import StudentsData from './components/CRUDClass/StudentsData';
import HooksStateExample from './components/Hooks/HooksStateExample';
import AddProduct from './SoleStreet/Admin/AddProduct';
import ViewProducts from './SoleStreet/Admin/ViewProducts';
import Assignment from './Assignment';
import 'react-toastify/ReactToastify.css'
import AdminLogin from './SoleStreet/Admin/AdminLogin';
import Dashboard from './SoleStreet/Admin/Dashboard';
import Welcome from './SoleStreet/Admin/Welcome';
import Customersdata from './SoleStreet/Admin/Customersdata';
import ViewBookings from './SoleStreet/Admin/ViewBookings';
import AddReview from './SoleStreet/Admin/AddReview';
import MainComp from './components/Context/MainComp';
import { createContext, useState } from 'react';
import MemoExample from './components/Hooks/MemoExample';
import RefExample from './components/Hooks/RefExample';
import { data } from 'react-router';
import BasicExample from './components/UI/BasicExample';

// export const loginStatus = createContext()

function App() {            //npx json-server database.json -p 5000//
  // const [token,setToken] = useState({status: false, data: ''})
  return (
    
           <>
          {/* // <loginStatus.Provider value = {[token, setToken]}> */}
          {/* <StateExample/> */}
          {/* <Navbar/> */}
          {/* <Hero/>
          <AllProducts/>
          <ProductDetails/>
          <About/>
          <Contact/> */}
          {/* <AdminLogin/> */}
          {/* <AddProduct/> */}
          {/* <Routing/> */}
          {/* <AddReview/> */}
          {/* <Dashboard /> */}
          {/* <MainComp/> */}
          {/* <ViewProducts/> */}
          {/* <ViewProducts/> */}
          {/* <Footer/> */}
          {/* <LifeCycleMethods/> */}
          {/* <Welcome/> */}
          {/* <UnMounting/> */}
          {/* <UserData/> */}
          {/* <AddStudent/> */}
          {/* <StudentsData/> */}
          {/* <HooksStateExample/> */}
          {/* </loginStatus.Provider> */}
          {/* <MemoExample/> */}
          {/* <RefExample/> */}
          <BasicExample/>
           </>
    // <div className="App">
    //   {/* <SampleClass name ="Class Component"/> */}
    //       {/* <StyleExample/>
    //       <ModuleCSSExample/> */}
    //       {/* <h2 className='text-bg-danger p-5 text-center'>Welcome To Bootstrap</h2> */}
    //       <h2 className='hi'>Application</h2>
        
    // </div>
    
  );
}

export default App;
