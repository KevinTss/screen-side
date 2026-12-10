import { useState } from "react"
import { Footer, FooterContent, CVButton } from "./style"
import { Text } from "../../ui"
import { Container } from "../../../styles"
import CVModal from "../../cv-modal/CVModal"

const FooterSection = () => {
  const [cvOpen, setCvOpen] = useState(false)

  return (
    <>
      <Footer>
        <Container>
          <FooterContent>
            <Text>&copy; {`${new Date().getFullYear()} ScreenSide`}</Text>
            <CVButton onClick={() => setCvOpen(true)}>View my CV</CVButton>
          </FooterContent>
        </Container>
      </Footer>

      {cvOpen && <CVModal onClose={() => setCvOpen(false)} />}
    </>
  )
}

export default FooterSection
