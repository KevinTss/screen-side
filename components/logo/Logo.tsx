import Link from "next/link"
import styled from "styled-components"

const Logo = () => (
  <Link href="/" aria-label="ScreenSide home">
    <Wordmark>
      Screen<span>Side</span>
    </Wordmark>
  </Link>
)

const Wordmark = styled.span`
  color: #282a30;
  font-size: 20px;
  font-weight: 300;
  letter-spacing: 0.02em;

  span {
    color: #7070ff;
  }
`

export default Logo
