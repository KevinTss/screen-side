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
`

export const Brand = styled.a`
  display: flex;
  align-items: baseline;
  gap: 12px;
  color: #edf4fb;
`

export const BrandMark = styled.span`
  font-family: Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.06em;

  span {
    color: #8c96ff;
  }
`

export const BrandNote = styled.span`
  color: #8494a8;
  font-family: "Courier New", monospace;
  font-size: 9px;
  letter-spacing: 0.04em;
  text-transform: uppercase;

  @media only screen and (max-width: 498px) {
    display: none;
  }
`

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 27px;
  flex-grow: 1;
  justify-content: center;
  margin-left: 80px;
`

export const NavLink = styled.a`
  color: #a5b2c2;
  font-size: 13px;
  transition: color 160ms ease;

  &:hover {
    color: #edf4fb;
  }

  @media only screen and (max-width: 498px) {
    display: none;
  }
`

export const CVButton = styled.button`
  color: #a5b2c2;
  font-size: 13px;
  background: transparent;
  border: 0;
  padding: 0;
  cursor: pointer;
  transition: color 160ms ease;

  &:hover {
    color: #edf4fb;
  }
`

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
`

export const LinkedInLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: 1px solid rgba(220, 235, 255, 0.24);
  border-radius: 5px;
  color: #d8e3ef;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -0.06em;
  transition: border-color 160ms ease, background-color 160ms ease;

  &:hover {
    border-color: rgba(220, 235, 255, 0.56);
    background: rgba(220, 235, 255, 0.1);
  }

  @media only screen and (max-width: 498px) {
    display: none;
  }
`

export const ContactButton = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 38px;
  border: 1px solid rgba(183, 225, 255, 0.48);
  border-radius: 7px;
  padding: 0 15px;
  background: linear-gradient(135deg, rgba(105, 139, 244, 0.88), rgba(82, 184, 211, 0.82));
  box-shadow: 0 10px 28px rgba(65, 123, 209, 0.14);
  color: white;
  font-size: 13px;
  font-weight: 600;
  transition: background 160ms ease, transform 160ms ease;

  &:hover {
    background: linear-gradient(135deg, rgba(123, 153, 249, 0.94), rgba(95, 198, 222, 0.9));
    transform: translateY(-1px);
  }

  @media only screen and (max-width: 498px) {
    min-height: 34px;
    padding: 0 11px;
    font-size: 12px;
  }
`
