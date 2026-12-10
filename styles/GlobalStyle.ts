import { createGlobalStyle } from "styled-components"

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    text-decoration: none;
    font-family: Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }

  html,
  body,
  #__next {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    flex-basis: auto;
    overflow-x: hidden;
  }

  body {
    background-color: #ffffff;
    color: #282a30;
  }

  ::selection {
    background: #7070ff;
    color: white;
  }
`
