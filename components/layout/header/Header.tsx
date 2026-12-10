import { useState } from "react"
import {
  Header,
  Content,
  Nav,
  NavLink,
  CVButton,
  Actions,
  LinkedInLink,
  ContactButton,
} from "./style"
import { Container } from "../../../styles"
import Logo from "../../logo"
import CVModal from "../../cv-modal/CVModal"

const HeaderSection = () => {
  const [cvOpen, setCvOpen] = useState(false)

  return (
    <>
      <Header>
        <Container>
          <Content>
            <Logo />
            <Nav>
              <NavLink href="#top">Home</NavLink>
              <NavLink href="#now">Now</NavLink>
              <NavLink href="#projects">Projects</NavLink>
              <CVButton onClick={() => setCvOpen(true)}>CV</CVButton>
            </Nav>
            <Actions>
              <LinkedInLink
                href="https://fr.linkedin.com/in/kevin-tassi/fr"
                target="_blank"
                rel="noreferrer"
                aria-label="Kevin Tassi on LinkedIn"
              >
                in
              </LinkedInLink>
              <ContactButton
                href="https://fr.linkedin.com/in/kevin-tassi/fr"
                target="_blank"
                rel="noreferrer"
              >
                Contact me
              </ContactButton>
            </Actions>
          </Content>
        </Container>
      </Header>

      {cvOpen && <CVModal onClose={() => setCvOpen(false)} />}
    </>
  )
}

export default HeaderSection
