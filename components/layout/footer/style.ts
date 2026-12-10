import styled from "styled-components"
export const Footer = styled.footer`
  display: flex;
  justify-content: center;
  border-top: 1px solid #e9e8ea;
  padding: 28px 0 36px;
  background-color: #f9f8f9;

  p {
    color: #86848d;
    font-family: "Courier New", monospace;
    font-size: 0.6875rem;
  }
`

export const FooterContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`

export const CVButton = styled.button`
  border: 1px solid #dcdbdd;
  border-radius: 6px;
  padding: 7px 14px;
  background: #ffffff;
  color: #3c4149;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition:
    border-color 160ms ease,
    color 160ms ease;

  &:hover {
    border-color: #c9c8cc;
    color: #282a30;
  }
`
