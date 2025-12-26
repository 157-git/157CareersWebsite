// import React, { useState } from 'react';
// import './Navbar1.css'; // Import CSS file
// import { NavLink,Link } from "react-router-dom";
// import { Typewriter } from "react-simple-typewriter";
// import logo from "./Images/logo.png";


// const Navbar1 = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };
//    const scrollToTop = () => {
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth" ,
//     });
//   };

//   return (
//     <header className="header">
//       <nav className="nav container-nav">
//         <div className="nav__data">
//           <div className="logo">
//               <div>
//                 <Link to="/">
//                 <img src={logo} alt="" onClick={scrollToTop}  className="logo" />
//                 </Link>
//               </div>
              
//               <div className="nav-brand">
//                 <Link to="/">
//                 <h4 onClick={scrollToTop} >
//         157{''}
//         <span style={{ color: 'red', fontWeight: 'bold' }}>
//           {/* Style will be inherited from the parent element */}
//           <Typewriter
//             words={['Careers', 'Industries']}
//             loop={Infinity}
//             cursor
//             cursorStyle='_'
//             typeSpeed={70}
//             deleteSpeed={50}
//             delaySpeed={1000}
            
//           />
//         </span>
//       </h4>

//                 <p className="navbar-brand">Symbol Of Uniqueness</p>
//                 </Link>
//               </div>
//             </div>

//           <div className="nav__toggle" id="nav-toggle" onClick={toggleMenu}>
//             <i id='nav-toggle-1' className={`ri-menu-line nav__burger ${isMenuOpen ? 'show-icon' : ''}`}></i>
//             <i className={`ri-close-line nav__close ${isMenuOpen ? 'show-icon' : ''}`}></i>
//           </div>
         
//         </div>
         
//         <div className={`nav__menu ${isMenuOpen ? 'show-menu' : ''}`} id="nav-menu">
//           <ul className="nav__list">
//             {/* Dropdown 1 */}
//             <li className="dropdown__item">
//               <div className="nav__link">
//                 Known Us <i className="ri-arrow-down-s-line dropdown__arrow"></i>
//               </div>

//               <ul className="dropdown__menu">
//                 <li>
//                   <NavLink to="./overview" className="dropdown__link">
//                     <i className="ri-pie-chart-line"></i> Overview
//                   </NavLink>                          
//                 </li>

//                 <li>
//                   <NavLink to="./myteam" className="dropdown__link">
//                     <i className="ri-arrow-up-down-line"></i> Our Team
//                   </NavLink>
//                 </li>
//               </ul>
//             </li>
//              <li><NavLink to="./about" className="nav__link">About Us</NavLink></li>

//             {/* Dropdown 2 */}
//             <li className="dropdown__item">
//               <div className="nav__link">
//                 Our Ventures <i className="ri-arrow-down-s-line dropdown__arrow"></i>
//               </div>

//               <ul className="dropdown__menu">
//                 <li>
//                   <NavLink to="./industriesWeServe" className="dropdown__link">
//                     <i className="ri-user-line"></i> Industries We Serve
//                   </NavLink>                          
//                 </li>
//               </ul>
//             </li>
//              <li className="dropdown__item">
//               <div className="nav__link">
//                 Services <i className="ri-arrow-down-s-line dropdown__arrow"></i>
//               </div>

//               <ul className="dropdown__menu">
//                 <li>
//                   <NavLink to="./consultancy" className="dropdown__link">
//                     <i className="ri-user-line"></i> Consultancy
//                   </NavLink>                          
//                 </li>
//                 <li>
//                   <NavLink to="outsourcing" className="dropdown__link">
//                     <i className="ri-user-line"></i> Outsoursing
//                   </NavLink>                          
//                 </li>
//                 <li>
//                   <NavLink  to="./technology" className="dropdown__link">
//                     <i className="ri-user-line"></i> Technology
//                   </NavLink>                          
//                 </li>
//               </ul>
//             </li>

//             <li><NavLink to="./maindata" className="nav__link">Recruitment</NavLink></li>
//             <li><NavLink to="./contactus" className="nav__link">Contact us</NavLink></li>
//           </ul>
//         </div>
//       </nav>
//     </header>
//   );
// }

// export default Navbar1;



import React, { useState } from 'react';
import '../css/Navbar1.css'; 
import { NavLink, Link } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";
import logo from "../Images/logo.png";


const Navbar1 = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };


  return (
    <header className="header">
      <nav className="nav container-nav">
        <div className="nav__data">
          <div className="logo">
            <div>
              <Link to="/">
                <img src={logo} alt="" className="logo" />
              </Link>
            </div>
            <div className="nav-brand">
              <Link to="/">
                <h4>
                  157{''}
                  <span style={{ color: 'red', fontWeight: 'bold' }}>
                    <Typewriter
                      words={['Careers', 'Industries']}
                      loop={Infinity}
                      cursor
                      cursorStyle='_'
                      typeSpeed={70}
                      deleteSpeed={50}
                      delaySpeed={1000}
                    />
                  </span>
                </h4>
                <p className="navbar-brand">Symbol Of Uniqueness</p>
              </Link>
            </div>
          </div>
          
        </div>
       <div className="nav__toggle" id="nav-toggle" onClick={toggleMenu}>
            <i id='nav-toggle-1' className={`ri-menu-line nav__burger ${isMenuOpen ? 'show-icon' : ''}`}></i>
            <i id='nav-toggle-2' className={`ri-close-line nav__close ${isMenuOpen ? 'show-icon' : ''}`}></i>
          </div>
        <div className={`nav__menu ${isMenuOpen ? 'show-menu' : ''}`} id="nav-menu">
           
          <ul className="nav__list">
            <li className="dropdown__item">
              <div className="nav__link"  onClick={() => toggleDropdown(1)}>
                Know Us <i className="ri-arrow-down-s-line dropdown__arrow"></i>
              </div>
              <ul className={`dropdown__menu ${activeDropdown === 1 ? 'show-dropdown' : ''}`}>
                {/* <li>
                  <NavLink to="./overview" className="dropdown__link" onClick={closeMenu}>
                     Overview
                  </NavLink>
                </li> */}
                <li><NavLink to="./about" className="dropdown__link" onClick={closeMenu}>About Us</NavLink></li>
                <li>
                  <NavLink to="./myteam" className="dropdown__link" onClick={closeMenu}>
                     Our Team
                  </NavLink>
                </li>
                
              </ul>
            </li>
            <li><NavLink to="./maindata" className="nav__link" onClick={closeMenu}>Recruitment</NavLink></li>
            {/* <li className="dropdown__item">
              <div className="nav__link" onClick={() => toggleDropdown(2)}>
                Our Ventures <i className="ri-arrow-down-s-line dropdown__arrow"></i>
              </div>
              <ul className={`dropdown__menu ${activeDropdown === 2 ? 'show-dropdown' : ''}`}>
                <li>
                  <NavLink to="./industriesWeServe" className="dropdown__link" onClick={closeMenu}>
                     Industries We Serve
                  </NavLink>
                </li>
              </ul>
            </li> */}
            <li className="dropdown__item">
              <div className="nav__link" onClick={() => toggleDropdown(3)}>
               IT Services <i className="ri-arrow-down-s-line dropdown__arrow"></i>
              </div>
              <ul className={`dropdown__menu ${activeDropdown === 3 ? 'show-dropdown' : ''}`}>
                <li>
                  <NavLink to="/Consultancy" className="dropdown__link" onClick={closeMenu}>
                    Software Development
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/Outsourcing" className="dropdown__link" onClick={closeMenu}>
                    App Development
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/technology" className="dropdown__link" onClick={closeMenu}>
                     Cloud Services
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/itSecurity" className="dropdown__link" onClick={closeMenu}>
                     IT Security
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dataRecovry" className="dropdown__link" onClick={closeMenu}>
                     Data Recovery
                  </NavLink>
                </li>
               
              </ul>
            </li>
            
            <li><NavLink to="/contactus" className="nav__link" onClick={closeMenu}>Contact us</NavLink></li>
            {/* <li className="nav__link "><input className='search' type="text" placeholder="Search here" /><i class="fa-solid fa-magnifying-glass"></i></li> */}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar1;

