import Link from "next/link"
import Image from "next/image"
import styled from "styled-components"

const Logo = () => (
  <Link href="/">
    <LogoWrap>
      <Image src="/screenside-mark.svg" alt="" width={27} height={27} />
      <Wordmark>Screen<span>Side</span></Wordmark>
    </LogoWrap>
  </Link>
)

const LogoWrap = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: #eef4fb;
`

const Wordmark = styled.span`
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.055em;

  span {
    color: #8ca3ff;
  }
`

export default Logo
