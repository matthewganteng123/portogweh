import { graphql, useStaticQuery } from "gatsby"
import React from "react"
import Img from "gatsby-image"
import About from "../components/About"

const AboutContainer = () => {
  const data = useStaticQuery(graphql`
    {
      about: file(relativePath: { eq: "aboutme.png" }) {
        childImageSharp {
          fluid(maxWidth: 600, quality: 90) {
            ...GatsbyImageSharpFluid
          }
        }
      }
    }
  `)

  return (
    <About id="About">
      <About.ContainerSection>
        <About.Wrapper>
          <About.LeftSection>
            <Img
              fluid={data.about.childImageSharp.fluid}
              alt="Hero-image"
              style={{ width: "100%", height: "100%", borderRadius: "8px" }}
            />
          </About.LeftSection>

          <About.RightSection>
            <About.SubTitle
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 3 }}
            >
              About me
            </About.SubTitle>

            <About.Title
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 3 }}
            >
              Get to know me
            </About.Title>

            <About.Description
              initial={{ opacity: 0.1 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 3 }}
            >
              Saya mengenal dunia teknologi saat usia saya 12 tahun saya sangat suka dengan teknologi saat saya pertama kali 
              mengenal{" "}
              <About.BolderCharacter>Teknologi. </About.BolderCharacter>
              Saya memutuskan untu memasuki dunia programing saat saya masuk SMK di SMK karmel, saya memilih jurusan
              RPL (rekayasa perangkat lunak) yang membuat saya semakin menyukai dunia {" "}
              <About.BolderCharacter>Programming. </About.BolderCharacter>
            
            </About.Description>

            <About.Description
              initial={{ opacity: 0.1 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 3 }}
            >
             Tetapi saat saya berkuliah saya akan mengambil jurusan manajemen bisnis, keanpa? karena menurut saya manajemen yang cocok untuk di masa mendatang
              sebab manajemen tidak akan tergantikan oleh AI atau semacamnya{" "}
              <About.BolderCharacter></About.BolderCharacter>
              .
            </About.Description>

            <About.Button to="/contact">Find more</About.Button>
          </About.RightSection>
        </About.Wrapper>
      </About.ContainerSection>
    </About>
  )
}

export default AboutContainer
