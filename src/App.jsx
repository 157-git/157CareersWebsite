// import "./App.css";

// import Footer from './js/footer'; // assuming 'js' is inside 'src'
// import GroupCompanys from './js/GroupCompanys';
// import IndustrisWeServe from './js/IndustrisWeServe';
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from './js/Home';
// import Consultancy from './js/Consultancy';
// import Outsourcing from './js/Outsourcing';
// import Technology from './js/Technology';
// import Product from './js/Product';
// import ContactUs from './js/ContactUs';
// import MyTeam from './js/MyTeam';

// import OverView from './js/OverView';
// import About1 from './js/About1';
// import MainData from './js/MainData';
// import Navbar1 from './js/Navbar1';
// import GoToTop from './js/goToTop';
// import ChatBot from './js/chatBot';
// import ItSecurity from './js/ItSecurity';
// import DataRecovery from './js/dataRecovery';
// import SearchBar from './js/searchBar';
// import 'aos/dist/aos.css';



// function App() {

 


//   return (
//     <>
//      <div className="App">
  
//     <BrowserRouter>

//       <Navbar1 />
      
//     <Routes>
//       <Route path="/" element={<Home/>}></Route>
//       <Route path='/groupCompanys' element={<GroupCompanys/>}></Route>
//       <Route path='/industriesWeServe' element={<IndustrisWeServe/>}></Route>
//       <Route path='/consultancy' element={<Consultancy/>}></Route>
//       <Route path='/outsourcing' element={<Outsourcing/>}></Route>
//       <Route path='/technology' element={<Technology/>}></Route>
//       <Route path='/product' element={<Product/>}></Route>
//       <Route path='/contactus' element={<ContactUs/>}></Route>
//       <Route path='/myteam' element={<MyTeam/>}></Route>
//       {/* <Route path='/award' element={<Award/>}></Route> */}
//       <Route path='/overview' element={<OverView/>}></Route>
//       <Route path='/about' element={<About1/>}></Route>
//       <Route path='/maindata' element={<MainData/>}></Route>
//        <Route path='/itSecurity' element={<ItSecurity/>}></Route>
//        <Route path='/dataRecovry' element={<DataRecovery/>}></Route>
//     </Routes>
    
//     <GoToTop/>
//     {/* <h1 className="scroll" onClick={scrollToTop}>^</h1> */}
//     {/* <ContactUs/> */}
//     <Footer/>
    
//     <ChatBot/>
//      <SearchBar/>
    
//     </BrowserRouter>
    
//     </div>
    
//     </>
//   );
// }

// export default App;


import "./App.css";

import Footer from './js/Footer';
import GroupCompanys from './js/GroupCompanys';
import IndustrisWeServe from './js/IndustrisWeServe';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './js/Home';
import Consultancy from './js/Consultancy';
import Outsourcing from './js/Outsourcing';
import Technology from './js/Technology';
import Product from './js/Product';
import ContactUs from './js/ContactUs';
import MyTeam from './js/MyTeam';
import OverView from './js/OverView';
import About1 from './js/About1';
import MainData from './js/MainData';
import Navbar1 from './js/Navbar1';
import GoToTop from './js/GoToTop';
import ChatBot from './js/ChatBot';
import ItSecurity from './js/ItSecurity';
import DataRecovery from './js/dataRecovery';
import SearchBar from './js/SearchBar';
import 'aos/dist/aos.css';

function App() {
  return (
    <>
      <div className="App">
        <BrowserRouter>
          <Navbar1 />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path='/groupCompanys' element={<GroupCompanys />} />
            <Route path='/industriesWeServe' element={<IndustrisWeServe />} />
            <Route path='/consultancy' element={<Consultancy />} />
            <Route path='/outsourcing' element={<Outsourcing />} />
            <Route path='/technology' element={<Technology />} />
            <Route path='/product' element={<Product />} />
            <Route path='/contactus' element={<ContactUs />} />
            <Route path='/myteam' element={<MyTeam />} />
            <Route path='/overview' element={<OverView />} />
            <Route path='/about' element={<About1 />} />
            <Route path='/maindata' element={<MainData />} />
            <Route path='/itSecurity' element={<ItSecurity />} />
            <Route path='/dataRecovry' element={<DataRecovery />} />
          </Routes>

          <GoToTop />
          <Footer />
          <ChatBot />
          <SearchBar />
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
