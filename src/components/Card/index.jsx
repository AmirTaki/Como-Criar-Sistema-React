import { Container, Description, Img, Itens, Title } from "./styles"

const Card = () => {
    return(
        <Container>
            <Img>
                <img src="" alt="" />
            </Img>
            <Description>
                <Title>Apartamento</Title>
                <Itens>
                    <span></span>
                    <span>R$ 2.400,00 / mes</span>
                </Itens>
            </Description>
        </Container>
    )
}

export default Card