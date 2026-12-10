import styled from "styled-components"

export const Header = styled.header`
  position: sticky;
  top: 0;
  width: 100%;
  height: 74px;
  display: flex;
  justify-content: center;
  border-bottom: 1px solid #e9e8ea;
  background-color: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(20px) saturate(130%);
  z-index: 2;
`

export const Content = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: space-between;
`






export const CVButton = styled.button`
  border: 1px solid #dcdbdd;
  border-radius: 6px;
  padding: 7px 14px;
  background: transparent;
  color: #3c4149;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: border-color 160ms ease, color 160ms ease;

  &:hover {
    border-color: #c9c8cc;
    color: #282a30;
  }
`



