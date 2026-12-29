import { NavLink } from "react-router-dom";

function Header() {
    //const navigate = useNavigate()
    return (
        <header>
            <ul >
                <li><NavLink 
                        to='' 
                        className={({isActive})=>{  return isActive == true ? 'text-blue-700':''}}
                    >Home</NavLink></li>
                <li><NavLink 
                        to='about' 
                        className={({isActive})=>{  return isActive == true ? 'text-blue-700':''}}
                    >About</NavLink></li>
                <li><NavLink 
                        to='contact'
                        className={({isActive})=>{  return isActive == true ? 'text-blue-700':''}}
                    >Contact</NavLink></li>
            </ul>
        </header>
    );
}

export default Header;