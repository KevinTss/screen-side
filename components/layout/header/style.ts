import styled from "styled-components"

export const Header = styled.header`
  position: sticky;
  top: 0;
  width: 100%;
  height: 74px;
  display: flex;
  justify-content: center;
  border-bottom: 1px solid rgba(220, 235, 255, 0.12);
  background-color: rgba(13, 23, 38, 0.68);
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
  border: 1px solid rgba(220, 235, 255, 0.28);
  border-radius: 6px;
  padding: 7px 14px;
  background: transparent;
  color: #dbe5f0;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: border-color 160ms ease, color 160ms ease;

  &:hover {
    border-color: rgba(220, 235, 255, 0.6);
    color: #ffffff;
  }
`



