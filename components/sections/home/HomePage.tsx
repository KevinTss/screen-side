import styled from "styled-components"

const projects = [
  {
    name: "Atlassian",
    image: "/projects/atlassian.jpg",
    kind: "Senior Forward Deployed Engineer · 2025 – now",
    description:
      "Building the new Feedback App on top of Jira Product Discovery, so teams can gather and act on feedback inside the Atlassian suite.",
    tone: "blue",
  },
  {
    name: "Cycle",
    image: "/projects/cycle.jpg",
    kind: "Founding Engineer · 2022 – 2024",
    description:
      "An all-in-one tool for product-centric teams. I built and led the engineering team from inception and owned delivery end to end.",
    tone: "violet",
  },
  {
    name: "Skipr",
    image: "/projects/skipr.jpg",
    kind: "Frontend Developer · 2021 – 2022",
    description:
      "Frontend work on a complete corporate mobility platform that brings every mobility option into one company policy.",
    tone: "green",
  },
  {
    name: "Simplycure",
    image: "/projects/simplycure.jpg",
    kind: "Lead Developer · 2021",
    description:
      "Formerly Compliment.me. Health practitioners compare supplements from hundreds of labs and send recommendations their patients can order.",
    tone: "orange",
  },
  {
    name: "Wooclap",
    image: "/projects/wooclap.jpg",
    kind: "Developer → Growth Engineer · 2019 – 2021",
    description:
      "Frontend and UI/UX on an interactive learning platform, then internal tooling, automation, tracking and SEO as Growth Engineer.",
    tone: "blue",
  },
  {
    name: "Fishtripr",
    image: "/projects/fishtripr.jpg",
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
              {project.image ? (
                <ProjectImage
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  loading="lazy"
                />
              ) : (
                <ProjectPlaceholder>Image coming soon</ProjectPlaceholder>
              )}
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
    radial-gradient(circle at 78% 0%, rgba(112, 112, 255, 0.05), transparent 30%),
    radial-gradient(circle at 8% 42%, rgba(112, 112, 255, 0.025), transparent 25%),
    #ffffff;
  color: #282a30;
`

const Hero = styled.section`
  position: relative;
  min-height: 700px;
  overflow: hidden;
  border-bottom: 1px solid #e9e8ea;
  background: #ffffff;
`

const HeroGlow = styled.div`
  position: absolute;
  top: -290px;
  left: 36%;
  width: 680px;
  height: 680px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(112, 112, 255, 0.09), rgba(112, 112, 255, 0) 68%);
  filter: blur(14px);
  pointer-events: none;
`

const HeroGrid = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.5;
  background-image: linear-gradient(rgba(40, 42, 48, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(40, 42, 48, 0.035) 1px, transparent 1px);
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
  color: #282a30;
  font-size: clamp(48px, 7vw, 96px);
  font-weight: 600;
  letter-spacing: -0.075em;
  line-height: 0.98;
`

const HeroTitleMuted = styled.span`
  color: #86848d;
`

const HeroIntro = styled.p`
  max-width: 520px;
  margin-top: 34px;
  color: #6f6e77;
  font-size: 17px;
  line-height: 1.65;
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
  border-bottom: 1px solid #e9e8ea;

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
  color: #282a30;
  font-size: clamp(32px, 4.5vw, 58px);
  font-weight: 500;
  letter-spacing: -0.065em;
  line-height: 1.02;
`

const NowDescription = styled.p`
  max-width: 520px;
  margin-top: 22px;
  color: #6f6e77;
  font-size: 15px;
  line-height: 1.6;
`

const NowLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  border-bottom: 1px solid rgba(112, 112, 255, 0.45);
  padding-bottom: 6px;
  color: #7070ff;
  font-size: 14px;
  transition: color 160ms ease, border-color 160ms ease;

  &:hover {
    border-color: #282a30;
    color: #282a30;
  }
`

const ProjectsTitle = styled.h2`
  margin-bottom: 28px;
  color: #282a30;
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
  border: 1px solid #e9e8ea;
  border-radius: 9px;
  background: #ffffff;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6), 0 20px 60px rgba(40, 42, 48, 0.05);
  backdrop-filter: blur(18px) saturate(125%);
  transition: border-color 180ms ease, transform 180ms ease;

  &:hover {
    border-color: #c9c8cc;
    transform: translateY(-3px);
  }
`

const ProjectImage = styled.img`
  display: block;
  width: 100%;
  height: calc(100% - 35px);
  object-fit: cover;
  object-position: top center;
`

const ProjectPlaceholder = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: calc(100% - 35px);
  color: #86848d;
  font-family: "Courier New", monospace;
  font-size: 12px;
`

const ProjectVisual = styled.div`
  position: relative;
  height: 240px;
  overflow: hidden;
  border-bottom: 1px solid #e9e8ea;
  background: #f4f2f4;
  backdrop-filter: blur(14px) saturate(120%);

  &.blue {
    background: radial-gradient(circle at 72% 44%, rgba(112, 112, 255, 0.1), transparent 40%), #f4f2f4;
  }

  &.violet {
    background: radial-gradient(circle at 30% 45%, rgba(112, 112, 255, 0.1), transparent 42%), #f4f2f4;
  }

  &.green {
    background: radial-gradient(circle at 75% 40%, rgba(112, 112, 255, 0.1), transparent 42%), #f4f2f4;
  }

  &.orange {
    background: radial-gradient(circle at 32% 40%, rgba(112, 112, 255, 0.1), transparent 42%), #f4f2f4;
  }
`

const WindowBar = styled.div`
  display: flex;
  align-items: center;
  height: 35px;
  border-bottom: 1px solid #e9e8ea;
  padding: 0 12px;
`

const WindowDots = styled.div`
  display: flex;
  gap: 4px;

  i {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #86848d;
  }
`

const WindowTitle = styled.span`
  margin-left: 12px;
  color: #6f6e77;
  font-family: "SFMono-Regular", Consolas, monospace;
  font-size: 9px;
`








const ProjectBody = styled.div`
  padding: 21px 22px 23px;
`

const ProjectMeta = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  color: #6f6e77;
  font-family: "SFMono-Regular", Consolas, monospace;
  font-size: 10px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`

const ProjectName = styled.h2`
  margin-top: 22px;
  color: #282a30;
  font-size: 26px;
  font-weight: 500;
  letter-spacing: -0.04em;
`

const ProjectDescription = styled.p`
  max-width: 420px;
  margin-top: 12px;
  color: #6f6e77;
  font-size: 14px;
  line-height: 1.6;
`

const SectionEyebrow = styled.p`
  color: #7070ff;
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
  color: #282a30;
  font-size: clamp(46px, 7vw, 94px);
  font-weight: 500;
  letter-spacing: -0.08em;
  line-height: 0.96;
`

const ContactLink = styled.a`
  display: inline-block;
  margin-top: 36px;
  border-bottom: 1px solid #7070ff;
  padding-bottom: 7px;
  color: #7070ff;
  font-size: 15px;
  transition: color 160ms ease, border-color 160ms ease;

  &:hover {
    border-color: #282a30;
    color: #282a30;
  }
`

export default HomePage
