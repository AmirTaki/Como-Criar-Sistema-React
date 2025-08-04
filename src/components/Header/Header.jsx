import Global from "../../Styles/Global";

const Header = () => {
    return(
        <nav>
            <Global />
        
            <ul>
                <li style={{backgroundColor:"var(--blue)"}}>Home</li>
                <li>Program</li>
                <li>About us</li>
                <li>Campus</li>
                <li>Testimonials</li>
                <li>Contact us</li>
            </ul>
        </nav>
    )
}

export default Header;