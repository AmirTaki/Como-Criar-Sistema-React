import { Container, Description, Img, Intens } from "./styles"

const Card = () => {
    return(
        <Container>
            <Img>
                <img src="" alt="" />
            </Img>
            <Description>
                <Title>Apartamento</Title>
                <Intens>
                    <span></span>
                    <span>R$ 2.400,00 / mes</span>
                </Intens>
            </Description>
        </Container>
    )
}

export default Card