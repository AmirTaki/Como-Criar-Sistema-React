import Card from "../../components/Card"
import { Header, Wrapper } from "./styles"

    
const Home = () => {
    let Cards = []
    for (let i = 0; i < 4;  i++ ){
        Cards.push(<Card />)
    }
    return(
        <>
            <Header>
                <h2>Find the property of your</h2>
            </Header>
            <Wrapper>
            </Wrapper>
        </>
    )
}

export default Home