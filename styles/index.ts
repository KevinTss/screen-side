import styled from "styled-components"

export { GlobalStyle } from "./GlobalStyle"

export const Container = styled.div`
  max-width: 1180px;
  width: calc(100% - 64px);
  margin: 0 auto;

  @media only screen and (max-width: 760px) {
    width: calc(100% - 36px);
  }
`

export const Main = styled.main`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  z-index: 1;
`

export const Flex = styled.div<{ direction?: string }>`
  display: flex;
  flex-direction: ${({ direction }) => (direction ? direction : "row")};
  justify-content: flex-start;
  align-items: flex-start;
`
