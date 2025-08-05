import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Container, Item } from "./styles";



const Footer = () => {
    return (
        <Container>
            <Item>
                <img src="" alt="" />
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic quaerat officiis perspiciatis, </p>
                <nav>
                    <li><span><FaFacebook /></span></li>
                    <li><span><FaInstagram /></span></li>
                    <li><span><FaWhatsapp /></span></li>
                </nav>
            </Item>
        </Container>
    )

}

export default   Footer;