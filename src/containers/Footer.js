import { graphql, useStaticQuery } from "gatsby"
import React from "react"
import Img from "gatsby-image"
import Footer from "../components/Footer"

const FooterContainer = ({ siteAuthor }) => {
  const data = useStaticQuery(graphql`
    {
      icon: file(relativePath: { eq: "icon.jpg" }) {
        childImageSharp {
          fixed(width: 50, height: 50, quality: 90) {
            ...GatsbyImageSharpFixed
          }
        }
      }
    }
  `)

  return (
    <Footer>
      <Footer.Wrapper>
        <Footer.TopBar>
          <Footer.TopLeft>
            <Footer.ListItem to="/">
              <Img
                fixed={data.icon.childImageSharp.fixed}
                alt={siteAuthor}
                style={{ borderRadius: "50%" }}
              />
            </Footer.ListItem>
          </Footer.TopLeft>

          <Footer.TopCenter>
            <Footer.TitleCenter>Let's Talk</Footer.TitleCenter>
          </Footer.TopCenter>

          <Footer.TopRight>
            <Footer.Button to="/contact">Let's chat</Footer.Button>
          </Footer.TopRight>
        </Footer.TopBar>

        <Footer.BottomBar>
          <Footer.List>
            <Footer.ListItem to="/">Home</Footer.ListItem>
            <Footer.ListItem to="#About">About</Footer.ListItem>
            <Footer.ListItem to="#Projects">Projects</Footer.ListItem>
            <Footer.ListItem to="/contact">Contact</Footer.ListItem>
          </Footer.List>
          <Footer.Copyright>
            © {new Date().getFullYear()} | {siteAuthor}
          </Footer.Copyright>
        </Footer.BottomBar>
      </Footer.Wrapper>
    </Footer>
  )
}

export default FooterContainer
