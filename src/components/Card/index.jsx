import { Container, Description, Img, Itens, Title } from "./styles"

const Card = () => {
    return(
        <Container>
            <Img>
                <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" alt="" />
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