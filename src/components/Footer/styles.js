import styled from "styled-components";

export const Container = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    padding: 100px 150px;
    background-color: var(--white);
 
`
export const Item = styled.div`
    img{
        width: 200px;

    }
    h3{
        margin-bottom: 10px ;
    }
    ul {
        li{
            padding: 12px 0 ;
        }
    }
`
export const Copy = styled.div`
`
// export const Container = styled.div`
// `