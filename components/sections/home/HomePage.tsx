import Image from "next/image"
import styled, { keyframes } from "styled-components"

const projects = [
  {
    name: "Atlassian",
    image: "/projects/atlassian.webp",
    kind: "Product · 2025 – now",
    description:
      "Feedback, a new app in the Atlassian Product Collection. It captures customer feedback from support, sales, calls and surveys, and uses AI to surface the signal product teams should act on, connected to Jira Product Discovery.",
    tone: "blue",
  },
  {
    name: "Cycle",
    image: "/projects/cycle.webp",
    kind: "Founding Engineer · 2022 – 2024",
    description:
      "A feedback hub for product teams. Cycle gathered customer feedback from every channel, turned it into insights and linked it to the roadmap, so teams could explore, prioritize, plan, ship and tell customers what changed, all in one place.",
    tone: "violet",
  },
  {
    name: "Skipr",
    image: "/projects/skipr.webp",
    kind: "Frontend Developer · 2021 – 2022",
    description:
      "A corporate mobility platform. Companies give employees one budget and one app to use every mobility option, from public transport to shared bikes and cars, while fleet managers keep a flexible, sustainable policy without the admin work.",
    tone: "green",
  },
  {
    name: "Simplycure",
    image: "/projects/simplycure.webp",
    kind: "Lead Developer · 2021",
    description:
      "Formerly Compliment.me. A platform where health practitioners compare supplements from more than 250 labs, send a personalised recommendation in minutes and see what their patients actually order.",
    tone: "orange",
  },
  {
    name: "Wooclap",
    image: "/projects/wooclap.webp",
    kind: "Developer → Growth Engineer · 2019 – 2021",
    description:
      "An interactive platform that turns classes, trainings and conferences into active learning. Audiences answer live polls, quizzes, word clouds and Q&A from their phones, and results appear on screen in real time.",
    tone: "blue",
  },
  {
    name: "Fishtripr",
    image: "/projects/fishtripr.webp",
    kind: "Trainee → Lead Front-end Developer · 2017 – 2019",
    description:
      "A travel marketplace for anglers. Fishtripr let people search, compare and book hundreds of handpicked fishing trips, guides, lodges and fisheries around the world.",
    tone: "green",
  },
]

const HomePage = () => (
  <Page id="top">
    <Hero>
      <HeroGlow />
      <HeroInner>
        <Portrait>
          <Image
            src="/kevin.webp"
            alt="Kevin Tassi"
            width={640}
            height={800}
            sizes="128px"
            priority
          />
        </Portrait>
        <HeroTitle>
          Hi, I&apos;m Kev{" "}
          <Wave role="img" aria-label="waving hand">
            👋
          </Wave>
        </HeroTitle>
        <HeroIntro>
          Builder at heart. I&apos;ve spent ten years turning ideas into
          products, as an engineer, a founder and a product person, always close
          to the people who use them.
        </HeroIntro>
      </HeroInner>
    </Hero>

    <NowSection id="now">
      <SectionEyebrow>Now</SectionEyebrow>
      <NowContent>
        <NowTitle>Building a new product at Atlassian.</NowTitle>
        <NowDescription>
          Part of the new Atlassian Product Collection, which brings customer
          signal, prioritization and delivery together so product teams can make
          better decisions in the AI era.
        </NowDescription>
        <NowLink
          href="https://www.atlassian.com/collections/product"
          target="_blank"
          rel="noreferrer"
        >
          Learn more <span aria-hidden="true">↗</span>
        </NowLink>
      </NowContent>
    </NowSection>

    <Section id="projects">
      <ProjectsTitle>Highlighted projects</ProjectsTitle>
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
                <ProjectImage>
                  <Image
                    src={project.image}
                    alt={`${project.name} screenshot`}
                    fill
                    sizes="(max-width: 760px) 100vw, 580px"
                  />
                </ProjectImage>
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
      <ContactTitle>Let&apos;s connect.</ContactTitle>
      <ContactLinks>
        <ContactLink
          href="https://www.linkedin.com/in/kevin-tassi/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </ContactLink>
        <ContactLink
          href="https://substack.com/@kevintss"
          target="_blank"
          rel="noreferrer"
        >
          Substack
        </ContactLink>
        <ContactLink
          href="https://github.com/KevinTss"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </ContactLink>
      </ContactLinks>
    </ContactSection>
  </Page>
)

const Page = styled.div`
  min-height: 100%;
  overflow: hidden;
  background:
    radial-gradient(
      circle at 78% 0%,
      rgba(112, 112, 255, 0.05),
      transparent 30%
    ),
    radial-gradient(
      circle at 8% 42%,
      rgba(112, 112, 255, 0.025),
      transparent 25%
    ),
    #ffffff;
  color: #282a30;
`

const Hero = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 70vh;
  min-height: 70svh;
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
  background: radial-gradient(
    circle,
    rgba(112, 112, 255, 0.09),
    rgba(112, 112, 255, 0) 68%
  );
  filter: blur(14px);
  pointer-events: none;
`

const HeroInner = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: calc(100% - 64px);
  max-width: 760px;
  margin: 0 auto;
  padding: 96px 0;
  text-align: center;

  @media only screen and (max-width: 760px) {
    width: calc(100% - 36px);
    padding: 72px 0 80px;
  }
`

const Portrait = styled.figure`
  width: 128px;
  height: 128px;
  margin: 0 0 32px;
  overflow: hidden;
  border: 4px solid #ffffff;
  border-radius: 50%;
  background: #f4f2f4;
  box-shadow:
    0 0 0 1px #e9e8ea,
    0 16px 40px rgba(40, 42, 48, 0.1);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 22%;
  }

  @media only screen and (max-width: 760px) {
    width: 104px;
    height: 104px;
  }
`

const wave = keyframes`
  0%, 100% { transform: rotate(0deg); }
  15% { transform: rotate(14deg); }
  30% { transform: rotate(-6deg); }
  45% { transform: rotate(12deg); }
  60% { transform: rotate(-2deg); }
  75% { transform: rotate(6deg); }
`

const Wave = styled.span`
  display: inline-block;
  transform-origin: 70% 75%;
  animation: ${wave} 2.6s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const HeroTitle = styled.h1`
  color: #282a30;
  font-family: Georgia, "Iowan Old Style", "Times New Roman", serif;
  font-size: clamp(44px, 6vw, 68px);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.05;
`

const HeroIntro = styled.p`
  max-width: 560px;
  margin-top: 22px;
  color: #6f6e77;
  font-size: 18px;
  line-height: 1.6;

  a {
    color: #3c4149;
    text-decoration: underline;
    text-decoration-color: #c9c8cc;
    text-underline-offset: 3px;
    transition:
      text-decoration-color 160ms ease,
      color 160ms ease;
  }

  a:hover {
    color: #282a30;
    text-decoration-color: #7070ff;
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
  font-size: clamp(30px, 3.8vw, 46px);
  font-family: Georgia, "Iowan Old Style", "Times New Roman", serif;
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.1;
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
  transition:
    color 160ms ease,
    border-color 160ms ease;

  &:hover {
    border-color: #282a30;
    color: #282a30;
  }
`

const ProjectsTitle = styled.h2`
  margin-bottom: 28px;
  color: #282a30;
  font-size: clamp(28px, 3.4vw, 40px);
  font-family: Georgia, "Iowan Old Style", "Times New Roman", serif;
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.1;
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
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.6),
    0 20px 60px rgba(40, 42, 48, 0.05);
  backdrop-filter: blur(18px) saturate(125%);
  transition:
    border-color 180ms ease,
    transform 180ms ease;

  &:hover {
    border-color: #c9c8cc;
    transform: translateY(-3px);
  }
`

const ProjectImage = styled.div`
  position: relative;
  height: calc(100% - 35px);

  img {
    object-fit: cover;
    object-position: left top;
  }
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
    background:
      radial-gradient(
        circle at 72% 44%,
        rgba(112, 112, 255, 0.1),
        transparent 40%
      ),
      #f4f2f4;
  }

  &.violet {
    background:
      radial-gradient(
        circle at 30% 45%,
        rgba(112, 112, 255, 0.1),
        transparent 42%
      ),
      #f4f2f4;
  }

  &.green {
    background:
      radial-gradient(
        circle at 75% 40%,
        rgba(112, 112, 255, 0.1),
        transparent 42%
      ),
      #f4f2f4;
  }

  &.orange {
    background:
      radial-gradient(
        circle at 32% 40%,
        rgba(112, 112, 255, 0.1),
        transparent 42%
      ),
      #f4f2f4;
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
  font-size: 24px;
  font-family: Georgia, "Iowan Old Style", "Times New Roman", serif;
  font-weight: 400;
  letter-spacing: -0.02em;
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
  font-size: clamp(36px, 4.8vw, 56px);
  font-family: Georgia, "Iowan Old Style", "Times New Roman", serif;
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.05;
`

const ContactLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
  margin-top: 36px;
`

const ContactLink = styled.a`
  display: inline-block;
  border-bottom: 1px solid #7070ff;
  padding-bottom: 7px;
  color: #7070ff;
  font-size: 15px;
  transition:
    color 160ms ease,
    border-color 160ms ease;

  &:hover {
    border-color: #282a30;
    color: #282a30;
  }
`

export default HomePage
