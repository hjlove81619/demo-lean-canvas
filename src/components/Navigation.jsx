import { NavLink } from "react-router-dom";
import { FaHome, FaInfoCircle, FaEnvelope, FaTimes } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
import { useState } from "react";
import Button from "./Button";

export default function Navigation () {
    const navItems =  [
        {id: 'home', label : '홈', to : '', icon : FaHome},
        {id: 'about', label : '소개', to : 'about', icon : FaInfoCircle},
        {id: 'about2', label : '소개_수업', to : 'about2', icon : FaInfoCircle},
        {id: 'contact', label : '연락하기', to : 'contact', icon : FaInfoCircle},
        {id: 'canvases', label : 'canvas', to : 'canvases/5', icon : FaEnvelope},
    ]
    
    const [isMenuOpen, setIsMenuOpen] = useState(true);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
    return (
        <header className="static top-0 bg-gray-800 text-white px-4">
        <div className="sticky container mx-auto flex justify-between items-center h-14">
            <nav className="md:flex space-x-4">
            
                {navItems.map(item => 
                    <NavLink 
                        key={item.id}
                        to={item.to} 
                        className="hover:text-gray-300">
                        {item.label}
                    </NavLink>
                )}                
            </nav>
            <button className="md:hidden" onClick={toggleMenu}>
                <FaBars />
            </button>
            <Button className="hidden md:block">짐코딩 강의</Button>
            
            

            {/*<ul className="container mx-auto flex justify-between items-center h-14">
                <li>
                    <NavLink to="1/2"
                             className={({isActive, isPending}) => {
                                return isPending ? "pending" : isActive ? "active" : ""
                             }} >
                    홈
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to = "about"
                        className={({isPending, isActive})=> { 
                            return isPending ? "pending" : isActive ? "active" : ""
                        }}>
                        소개
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to = "contact"
                        className={({isPending, isActive})=> {
                            return isPending ? "pending" : isActive ? "active" : ""
                        }}>
                        연락하기
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to = "canvases/:id"
                        className={({isPending, isActive})=> {
                            return isPending ? "pending" : isActive ? "active" : ""
                        }}>
                        canvas
                    </NavLink>
                </li>
            </ul>*/}
        {/* Mobile Menu */}        
        </div>
        <aside
        className={`
        fixed top-0 left-0 w-64 h-full bg-gray-800 z-50
        ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        md:hidden transform transition-transform duration-300 ease-in-out`}
      >
        <div className="flex justify-end p-4">
          <button
            className="text-white focus:outline-none"
            aria-label="Close menu"
            onClick={toggleMenu}
          >
            <FaTimes className="h-6 w-6" />
          </button>
        </div>
        <nav className="flex flex-col space-y-4 p-4">
          {navItems.map(item => (
            <NavLink key={item.id} to={item.to} className="hover:text-gray-300">
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
        </header>
        
    )
}