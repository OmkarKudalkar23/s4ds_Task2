import React from 'react'
import { NavLink } from "react-router-dom";

function About() {
  return (
    <section 
    data-scroll
      data-scroll-speed="-0.2"   
      data-scroll-section 
    
    
    className="w-screen h-screen bg-gradient-to-b from-[#b87333] via-[#e0a875] to-[#f6d6b8] rounded-md px-6 md:px-20 py-16 flex flex-col">
  <h2
  style={{marginTop:"20vh"}} 
  className="text-4xl font-serif font-['Orbitron'] font-bold text-[#3b1d0c] text-center mb-12">
    Explore Our Virtual Halls
  </h2>

  <div className="flex-1 flex justify-center items-center">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl w-full">
      {[
        { title: "Hall A", desc: "Ancient Sculptures & Icons", img: "https://d2rdhxfof4qmbb.cloudfront.net/wp-content/uploads/2024/03/albert-hall-museum-jaipurcorridor.jpg", link: "/hall-a" },
        { title: "Hall B", desc: "Vintage Paintings & Murals", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfuWPhWNpsuqA1d1iIGHWuNbHMNKY3tjNDOIF7D6BiUNWtvpT17ezM0thy1Yq10Z2YD_E&usqp=CAU", link: "/hall-b" },
        { title: "Exhibits", desc: "Rare Historic Artifacts", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5RVbptBoiEuXkGbT4GLOru4TSQHN1k_XL7w&s", link: "/exhibits" }
      ].map((hall, index) => (
        <NavLink
          key={index}
          to={hall.link}
          className="group relative overflow-hidden rounded-2xl shadow-xl bg-[#f9e4cc] 
                     hover:shadow-2xl transform hover:scale-105 transition duration-500"
        >
          <img
            src={hall.img}
            alt={hall.title}
            className="w-full h-72 object-cover opacity-90 group-hover:opacity-100 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3b1d0c]/80 to-transparent flex flex-col justify-end p-6">
            <h3 className="text-2xl font-serif font-bold text-[#f9d67a] mb-2">
              {hall.title}
            </h3>
            <p className="text-[#f4e1c1]">{hall.desc}</p>
          </div>
        </NavLink>
      ))}
    </div>
  </div>
</section>



    
  )
}

export default About