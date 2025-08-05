import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Container, Item, Copy } from "./styles";

import LogoImg from "../../assets/logo.png"

const Footer = () => {
    return (
        <>
            <Container>
                <Item>
                    <img src={LogoImg} alt="" />
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic quaerat officiis , </p>
                    <nav>
                        <li><span><FaFacebook  size = {32}/></span></li>
                        <li><span><FaInstagram size = {32}/></span></li>
                        <li><span><FaWhatsapp size = {32} /></span></li>
                    </nav>
                </Item>
                <Item>
                    <h3>Our Services</h3>
                    <ul>
                        <li><span>Comprar</span></li>
                        <li><span>Alugar</span></li>
                        <li><span>Vender</span></li>
                    </ul>
                </Item>
                <Item>
                    <h3>Useful Links</h3>
                    <ul>
                        <li><span>Comprar</span></li>
                        <li><span>Alugar</span></li>
                        <li><span>Vender</span></li>
                    </ul>
                </Item>
                <Item>
                    <h3>Contact info</h3>
                    <ul>
                        <li><span>Comprar</span></li>
                        <li><span>Alugar</span></li>
                        <li><span>Vender</span></li>
                    </ul>
                </Item>
            </Container>
            <Copy>
                <p>© Copyright 2022 - Workside Tecnologia All Rights Reserved.</p>
                <ul>
                    <li><span>Termos de Uso</span></li>
                    <li><span>Política de Privacidade</span></li>
                    <li><span>Política de Cookies</span></li>
                </ul>
            </Copy>
        </>
    )

}

export default   Footer;