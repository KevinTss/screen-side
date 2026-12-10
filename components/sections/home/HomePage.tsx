import styled from "styled-components"

const projects = [
  {
    name: "Atlassian",
    kind: "Senior Forward Deployed Engineer · 2025 – now",
    description:
      "Building the new Feedback App on top of Jira Product Discovery, so teams can gather and act on feedback inside the Atlassian suite.",
    tone: "blue",
  },
  {
    name: "Cycle",
    kind: "Founding Engineer · 2022 – 2024",
    description:
      "An all-in-one tool for product-centric teams. I built and led the engineering team from inception and owned delivery end to end.",
    tone: "violet",
  },
  {
    name: "Skipr",
    kind: "Frontend Developer · 2021 – 2022",
    description:
      "Frontend work on a complete corporate mobility platform that brings every mobility option into one company policy.",
    tone: "green",
  },
  {
    name: "Compliment.me",
    kind: "Lead Developer · 2021",
    description:
      "Personalised vitamin and supplement plans built from expert recommendations.",
    tone: "orange",
  },
  {
    name: "Wooclap",
    kind: "Developer → Growth Engineer · 2019 – 2021",
    description:
      "Frontend and UI/UX on an interactive learning platform, then internal tooling, automation, tracking and SEO as Growth Engineer.",
    tone: "blue",
  },
  {
    name: "Fishtripr",
    kind: "Trainee → Lead Front-end Developer · 2017 – 2019",
    description:
      "A marketplace for fishing trips worldwide, where I grew from trainee to lead front-end developer (Vue.js, Node.js, AWS).",
    tone: "green",
  },
]

const HomePage = () => (
  <Page id="top">
    <Hero>
      <HeroGlow />
      <HeroGrid />
      <HeroInner>
        <HeroTitle>
          Helping product folks
          <br />
          <HeroTitleMuted>shape better products.</HeroTitleMuted>
        </HeroTitle>
        <HeroIntro>
          I&apos;m Kevin, a product engineer and entrepreneur based in Lyon. Ten years of building products, from founding engineer at startups to Forward Deployed Engineer at Atlassian.
        </HeroIntro>
        <HeroActions>
          <PrimaryLink href="#projects">View selected work</PrimaryLink>
        </HeroActions>
      </HeroInner>
    </Hero>

    <NowSection id="now">
      <SectionEyebrow>Now</SectionEyebrow>
      <NowContent>
        <NowTitle>
          Senior Forward Deployed Engineer at Atlassian.
        </NowTitle>
        <NowDescription>
          Building the new Feedback App on top of Jira Product Discovery, and
          working directly with strategic customers to drive adoption.
        </NowDescription>
        <NowLink
          href="https://www.atlassian.com/software/jira/product-discovery"
          target="_blank"
          rel="noreferrer"
        >
          Jira Product Discovery <span aria-hidden="true">↗</span>
        </NowLink>
      </NowContent>
    </NowSection>

    <Section id="projects">
      <ProjectsTitle>Selected work</ProjectsTitle>
      <ProjectGrid>
        {projects.map(project => (
          <ProjectCard key={project.name}>
            <ProjectVisual className={project.tone}>
              <WindowBar>
                <WindowDots>
                  <i />
                  <i />
                  <i />
                </WindowDots>
                <WindowTitle>{project.name.toLowerCase()}</WindowTitle>
              </WindowBar>
              <ProjectInterface>
                <InterfaceSidebar>
                  <InterfaceLine $active />
                  <InterfaceLine />
                  <InterfaceLine />
                  <InterfaceLine />
                </InterfaceSidebar>
                <InterfaceMain>
                  <InterfaceHeading />
                  <InterfaceRow $long />
                  <InterfaceRow />
                  <InterfaceRow $short />
                  <InterfaceGraph />
                </InterfaceMain>
              </ProjectInterface>
            </ProjectVisual>
            <ProjectBody>
              <ProjectMeta>
                <span>{project.kind}</span>
              </ProjectMeta>
              <ProjectName>{project.name}</ProjectName>
              <ProjectDescription>{project.description}</ProjectDescription>
            </ProjectBody>
          </ProjectCard>
        ))}
      </ProjectGrid>
    </Section>

    <ContactSection id="contact">
      <SectionEyebrow>Contact</SectionEyebrow>
      <ContactTitle>
        Let&apos;s connect.
      </ContactTitle>
      <ContactLink
        href="https://www.linkedin.com/in/kevin-tassi/"
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn profile
      </ContactLink>
    </ContactSection>
  </Page>
)

const Page = styled.div`
  min-height: 100%;
  overflow: hidden;
  background:
    radial-gradient(circle at 78% 0%, rgba(86, 137, 255, 0.1), transparent 30%),
    radial-gradient(circle at 8% 42%, rgba(86, 213, 230, 0.045), transparent 25%),
    #0d1725;
  color: #edf4fb;
`

const Hero = styled.section`
  position: relative;
  min-height: 700px;
  overflow: hidden;
  border-bottom: 1px solid rgba(220, 235, 255, 0.1);
  background: rgba(16, 29, 47, 0.78);
`

const HeroGlow = styled.div`
  position: absolute;
  top: -290px;
  left: 36%;
  width: 680px;
  height: 680px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(91, 157, 255, 0.14), rgba(91, 157, 255, 0) 68%);
  filter: blur(14px);
  pointer-events: none;
`

const HeroGrid = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.5;
  background-image: linear-gradient(rgba(203, 225, 255, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(203, 225, 255, 0.06) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: linear-gradient(to bottom, black, transparent 78%);
  pointer-events: none;
`

const HeroInner = styled.div`
  position: relative;
  width: calc(100% - 64px);
  max-width: 1180px;
  margin: 0 auto;
  padding: 166px 0 124px;

  @media only screen and (max-width: 760px) {
    width: calc(100% - 36px);
    padding: 112px 0 102px;
  }
`

const HeroTitle = styled.h1`
  max-width: 1060px;
  margin-top: 30px;
  color: #edf4fb;
  font-size: clamp(48px, 7vw, 96px);
  font-weight: 600;
  letter-spacing: -0.075em;
  line-height: 0.98;
`

const HeroTitleMuted = styled.span`
  color: #9aabba;
`

const HeroIntro = styled.p`
  max-width: 520px;
  margin-top: 34px;
  color: #b2bfce;
  font-size: 17px;
  line-height: 1.65;
`

const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 34px;
`

const PrimaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 38px;
  border: 1px solid rgba(183, 225, 255, 0.48);
  border-radius: 6px;
  padding: 0 15px;
  background: linear-gradient(135deg, rgba(105, 139, 244, 0.9), rgba(82, 184, 211, 0.86));
  box-shadow: 0 10px 28px rgba(65, 123, 209, 0.18);
  color: white;
  font-size: 13px;
  font-weight: 600;
  transition: background 160ms ease, transform 160ms ease;

  &:hover {
    background: linear-gradient(135deg, rgba(123, 153, 249, 0.96), rgba(95, 198, 222, 0.92));
    transform: translateY(-1px);
  }
`

const Section = styled.section`
  width: calc(100% - 64px);
  max-width: 1180px;
  margin: 0 auto;
  padding: 74px 0 106px;

  @media only screen and (max-width: 760px) {
    width: calc(100% - 36px);
  }
`

const NowSection = styled.section`
  width: calc(100% - 64px);
  max-width: 1180px;
  margin: 0 auto;
  padding: 82px 0 94px;
  border-bottom: 1px solid rgba(220, 235, 255, 0.1);

  @media only screen and (max-width: 760px) {
    width: calc(100% - 36px);
    padding: 64px 0 74px;
  }
`

const NowContent = styled.div`
  max-width: 720px;
  margin-top: 24px;
`

const NowTitle = styled.h2`
  color: #edf4fb;
  font-size: clamp(32px, 4.5vw, 58px);
  font-weight: 500;
  letter-spacing: -0.065em;
  line-height: 1.02;
`

const NowDescription = styled.p`
  max-width: 520px;
  margin-top: 22px;
  color: #aebdcd;
  font-size: 15px;
  line-height: 1.6;
`

const NowLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  border-bottom: 1px solid rgba(159, 194, 255, 0.7);
  padding-bottom: 6px;
  color: #b7d0ff;
  font-size: 14px;
  transition: color 160ms ease, border-color 160ms ease;

  &:hover {
    border-color: #d7edff;
    color: #edf4fb;
  }
`

const ProjectsTitle = styled.h2`
  margin-bottom: 28px;
  color: #edf4fb;
  font-size: clamp(30px, 4vw, 48px);
  font-weight: 500;
  letter-spacing: -0.06em;
  line-height: 1;
`

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  @media only screen and (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`

const ProjectCard = styled.article`
  overflow: hidden;
  border: 1px solid rgba(220, 235, 255, 0.13);
  border-radius: 9px;
  background: rgba(29, 47, 68, 0.46);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.045), 0 20px 60px rgba(0, 0, 0, 0.12);
  backdrop-filter: blur(18px) saturate(125%);
  transition: border-color 180ms ease, transform 180ms ease;

  &:hover {
    border-color: rgba(187, 222, 255, 0.34);
    transform: translateY(-3px);
  }
`

const ProjectVisual = styled.div`
  position: relative;
  height: 240px;
  overflow: hidden;
  border-bottom: 1px solid rgba(220, 235, 255, 0.1);
  background: rgba(21, 38, 58, 0.52);
  backdrop-filter: blur(14px) saturate(120%);

  &.blue {
    background: radial-gradient(circle at 72% 44%, rgba(92, 151, 244, 0.3), transparent 40%), rgba(21, 38, 58, 0.58);
  }

  &.violet {
    background: radial-gradient(circle at 30% 45%, rgba(135, 113, 231, 0.24), transparent 42%), rgba(31, 35, 65, 0.58);
  }

  &.green {
    background: radial-gradient(circle at 75% 40%, rgba(65, 189, 154, 0.2), transparent 42%), rgba(20, 49, 53, 0.52);
  }

  &.orange {
    background: radial-gradient(circle at 32% 40%, rgba(223, 148, 77, 0.18), transparent 42%), rgba(54, 41, 37, 0.48);
  }
`

const WindowBar = styled.div`
  display: flex;
  align-items: center;
  height: 35px;
  border-bottom: 1px solid rgba(220, 235, 255, 0.08);
  padding: 0 12px;
`

const WindowDots = styled.div`
  display: flex;
  gap: 4px;

  i {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #6d7f94;
  }
`

const WindowTitle = styled.span`
  margin-left: 12px;
  color: #91a2b5;
  font-family: "SFMono-Regular", Consolas, monospace;
  font-size: 9px;
`

const ProjectInterface = styled.div`
  display: flex;
  height: 205px;
  padding: 26px 26px 24px;
  opacity: 0.82;
`

const InterfaceSidebar = styled.div`
  width: 19%;
  border-right: 1px solid rgba(220, 235, 255, 0.12);
  padding: 2px 16px 0 0;
`

const InterfaceLine = styled.div<{ $active?: boolean }>`
  width: ${({ $active }) => ($active ? "78%" : "58%")};
  height: 6px;
  margin-bottom: 12px;
  border-radius: 3px;
  background: ${({ $active }) => ($active ? "#a9c5ff" : "rgba(220, 235, 255, 0.14)")};
`

const InterfaceMain = styled.div`
  position: relative;
  width: 81%;
  padding-left: 24px;
`

const InterfaceHeading = styled.div`
  width: 38%;
  height: 9px;
  margin-bottom: 22px;
  border-radius: 4px;
  background: rgba(235, 245, 255, 0.62);
`

const InterfaceRow = styled.div<{ $long?: boolean; $short?: boolean }>`
  width: ${({ $long, $short }) => ($long ? "92%" : $short ? "54%" : "72%")} ;
  height: 7px;
  margin-bottom: 13px;
  border-radius: 4px;
  background: rgba(220, 235, 255, 0.16);
`

const InterfaceGraph = styled.div`
  position: absolute;
  right: 0;
  bottom: 0;
  left: 24px;
  height: 54px;
  border-top: 1px solid rgba(220, 235, 255, 0.14);
  background: linear-gradient(150deg, transparent 38%, rgba(147, 177, 255, 0.16) 39%, rgba(147, 177, 255, 0.16) 40%, transparent 41%),
    linear-gradient(30deg, transparent 56%, rgba(147, 177, 255, 0.16) 57%, rgba(147, 177, 255, 0.16) 58%, transparent 59%);
`

const ProjectBody = styled.div`
  padding: 21px 22px 23px;
`

const ProjectMeta = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  color: #8192a8;
  font-family: "SFMono-Regular", Consolas, monospace;
  font-size: 10px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`

const ProjectName = styled.h2`
  margin-top: 22px;
  color: #edf4fb;
  font-size: 26px;
  font-weight: 500;
  letter-spacing: -0.04em;
`

const ProjectDescription = styled.p`
  max-width: 420px;
  margin-top: 12px;
  color: #b0bdcc;
  font-size: 14px;
  line-height: 1.6;
`

const SectionEyebrow = styled.p`
  color: #91b5ff;
  font-family: "SFMono-Regular", Consolas, monospace;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`

const ContactSection = styled.section`
  width: calc(100% - 64px);
  max-width: 1180px;
  margin: 0 auto;
  padding: 128px 0 150px;

  @media only screen and (max-width: 760px) {
    width: calc(100% - 36px);
    padding: 92px 0 110px;
  }
`

const ContactTitle = styled.h2`
  margin-top: 27px;
  color: #edf4fb;
  font-size: clamp(46px, 7vw, 94px);
  font-weight: 500;
  letter-spacing: -0.08em;
  line-height: 0.96;
`

const ContactLink = styled.a`
  display: inline-block;
  margin-top: 36px;
  border-bottom: 1px solid #86baff;
  padding-bottom: 7px;
  color: #9fc2ff;
  font-size: 15px;
  transition: color 160ms ease, border-color 160ms ease;

  &:hover {
    border-color: #c5e8ff;
    color: #edf4fb;
  }
`

export default HomePage
