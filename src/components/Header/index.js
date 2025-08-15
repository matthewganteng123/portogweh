import { graphql, useStaticQuery, Link } from "gatsby"
import React, { useEffect, useState } from "react"
import { FaBars, FaTimes } from "react-icons/fa"
import { IconContext } from "react-icons/lib"
import { animateScroll } from "react-scroll"
import Img from "gatsby-image" // <-- pakai gatsby-image

import {
  MobileIcon, Nav,
  NavBarContainer,
  NavItem, NavLinks, NavLogo,
  NavMenu, PageLink
} from "./styles/Header"

function Navbar({ siteTitle }) {
  const data = useStaticQuery(graphql`
    {
      icon: file(relativePath: { eq: "icon.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 50, quality: 90) {
            ...GatsbyImageSharpFluid
          }
        }
      }
    }
  `)

  const [click, setClick] = useState(false)
  const [scroll, setScroll] = useState(false)

  const handleClick = () => setClick(!click)

  const changeNav = () => {
    if (window.scrollY >= 80) {
      setScroll(true)
    } else {
      setScroll(false)
    }
  }
  const toggleHome = () => {
    animateScroll.scrollToTop()
  }

  useEffect(() => {
    changeNav()
    window.addEventListener("scroll", changeNav)
  }, [])

  return (
    <IconContext.Provider value={{ color: "#141414" }}>
      <Nav active={scroll} click={click}>
        <NavBarContainer>
          <NavLogo to="/" onClick={toggleHome}>
            <Img
              fluid={data.icon.childImageSharp.fluid}
              alt={siteTitle}
              style={{ borderRadius: "50%", width: "50px", height: "50px" }}
            />
          </NavLogo>

          <MobileIcon onClick={handleClick}>
            {click ? (
              <FaTimes color="hsl(34.9,98.6%,72.9%)" />
            ) : (
              <FaBars color="hsl(34.9,98.6%,72.9%)" />
            )}
          </MobileIcon>

          <NavMenu onClick={handleClick} click={click}>
            <NavItem>
              <PageLink to="/">Home</PageLink>
            </NavItem>
            <NavItem>
              <NavLinks to="About" exact="true" spy smooth offset={-80} duration={500}>
                About
              </NavLinks>
            </NavItem>
            <NavItem>
              <NavLinks to="Projects" spy exact="true" smooth offset={-80} duration={500}>
                Projects
              </NavLinks>
            </NavItem>
            <NavItem>
              <PageLink to="/contact">Contact</PageLink>
            </NavItem>
          </NavMenu>
        </NavBarContainer>
      </Nav>
    </IconContext.Provider>
  )
}

export default Navbar
