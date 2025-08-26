//Movies

// Iterative project
//blog

import iterative1 from "../images/karmel1.png"
import iterative2 from "../images/karmel2.png"
import iterative3 from "../images/karmel3.png"
import movie1 from "../images/port1.png"
import movie2 from "../images/port2.png"
import movie3 from "../images/port3.png"






export const projects = [
  {
    title: "WEB SMK KARMEL",
    description:
      "Web SMK karmel ini di buat untuk memenuhi nilai UTS saya.\n" +
      "\n" +
      "Saya membuat web ini dengan bantuan 2 orang karena tugas UTS ini harus berkelompok.\n" +
      "\n" +
      "kita menggunakan tema biru karena mengambil dari warna iqonic dari sekolah SMK karmel itu sendiri yang identik dengan warna biru dan kami membuat website ini dengan menggunakan framework laravel.",
    images: [
      { image: iterative1, title: "Homepage" },
      { image: iterative2, title: "Rating" },
      { image: iterative3, title: "Details" },
    ],
    tags: [ ],
    source: "https://iterative.ai",
    visit: "https://iterative.ai",
    id: 0,
  },


  // {
  //   title: "Unitech Pest Control",
  //   description:
  //     "After receiving positive feedback, the company decided to rebuild the main site they were using. This site was created using technologies that makes it easy for the company to change anything they want as it is integrated with contentful, querying the data with graphql they can change everything as they liked. Beyond that, the site is using the best SEO techniques out there ranking pretty high up on google search. ",
  //   images: [
  //     { image: secondSite1, title: "Homepage" },
  //     { image: secondSite2, title: "Information" },
  //     { image: secondSite3, title: "Scheduling" },
  //   ],
  //   tags: ["Gatsby", "Graphql", "Contentful", "StyledComponents"],
  //   visit: "https://stlouispestexterminator.com/",
  //   source: "https://stlouispestexterminator.com/",
  //   id: 3,
  // },
  {
    title: "PORTOFOLIO",
    description:
      "Web portofolio ini dibuat untuk mengenalkn diri saya ke lingkungan luar, dan bermaksud juga agar bisa melamar kerja di perusahaan nanti ketika saya sudah lulus. Web portofolio ini dibuat dengan bahasa pemrograman gatsby.",
    images: [
      { image: movie1, title: "Homepage" },
      { image: movie2, title: "Details" },
      { image: movie3, title: "Social" },
    ],
    tags: [],
    source: "https://github.com/enyelsequeira/movieshook",
    visit: "https://newmovies.netlify.app/movie",
    id: 1,
  },
                  
]
