import { graphql, useStaticQuery } from "gatsby"
import React from "react"
import Img from "gatsby-image"
import Hero from "../components/Hero"

const HeroContainer = () => {
  const data = useStaticQuery(graphql`
    {
      file(relativePath: { eq: "workpic.png" }) {
        childImageSharp {
          fluid(maxWidth: 800, quality: 90) {
            ...GatsbyImageSharpFluid
          }
        }
      }
    }
  `)

  return (
    <Hero>
      <Hero.Wrapper>
        <Hero.LeftSection>
          <Hero.Title
            initial={{ y: "-100vw" }}
            animate={{ y: 0 }}
            transition={{
              type: "spring",
              damping: 10,
              mass: 0.75,
              stiffness: 500,
              duration: 2,
            }}
          >
            Hello, I'm
          </Hero.Title>
          <Hero.Name
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 3 }}
          >
            Juan Matthew Ciputra
          </Hero.Name>
          <Hero.SubTitle
            initial={{ x: "-100vw" }}
            animate={{ x: 0 }}
            transition={{ delay: 1, duration: 1.5 }}
          >
            This is my portfolio
          </Hero.SubTitle>
        </Hero.LeftSection>

        <Hero.RightSection>
          <Img
            fluid={data.file.childImageSharp.fluid}
            alt="Hero-image"
            style={{ width: "100%", height: "100%" }}
          />
        </Hero.RightSection>
      </Hero.Wrapper>
    </Hero>
  )
}

export default HeroContainer
