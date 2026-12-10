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
  color: #6d7f94;
  font-family: "Courier New", monospace;
  font-size: 12px;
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
