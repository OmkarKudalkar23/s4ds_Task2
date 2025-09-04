import React from 'react'

function Infon() {
  return (
    <section
    data-scroll
            data-scroll-speed="4"
    className="w-screen h-screen px-8 md:px-20 bg-[#fff9f2] flex justify-center items-center">
      <div className="max-w-6xl w-full text-center flex flex-col justify-center items-center">
        <div className="max-w-4xl mx-auto mb-12">
          <h2
          style={{marginBottom:"3vh"}}
            className="text-4xl font-serif font-bold text-[#3b1d0c] mb-6"
            
          >
            About CyberMuseum
          </h2>
          <p style={{marginBottom:"10vh"}}
            className="text-lg text-[#5a2d0c] leading-relaxed animate-fadeInUp"
           
          >
            CyberMuseum is a virtual space that brings history, culture, and art to your fingertips. 
            Discover ancient sculptures, vintage paintings, and historic artifacts with immersive 360° views. 
            Our mission is to make heritage accessible to all.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-12">
          {[
            {
              title: "Preserve Heritage",
              desc: "Digitally safeguarding historical treasures for future generations.",
              icon: "🏛️"
            },
            {
              title: "Accessible to All",
              desc: "Bringing museums to your home with immersive 360° experiences.",
              icon: "🌍"
            },
            {
              title: "Interactive Learning",
              desc: "Engage with history through stories, visuals, and virtual tours.",
              icon: "📚"
            }
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-2"
              
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-[#3b1d0c] mb-2">{item.title}</h3>
              <p className="text-[#5a2d0c] text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button 
          style={{marginTop:"10px"}}
          className="px-8 py-3 bg-[#b87333] text-white font-semibold rounded-xl shadow-md hover:bg-[#a35f29] transition">
            Start Exploring
          </button>
        </div>
      </div>
    </section>
  )
}

export default Infon
