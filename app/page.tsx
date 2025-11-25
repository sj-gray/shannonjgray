'use client';
import { useState } from 'react';

export default function Home() {
  const galleryItems = [
    {
      title: "Projects",
      image: "/images/projects.jpg",
      link: "/projects"
    },
    {
      title: "About Me",
      image: "/images/about.jpg",
      link: "/about"
    },
    {
      title: "Blog",
      image: "/images/blog.jpg",
      link: "/blog"
    },
    {
      title: "Contact",
      image: "/images/contact.jpg",
      link: "/contact"
    }
  ]
return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      {/* Colored title box */}
      <div className="max-w-screen-lg mx-auto bg-lightblue text-[#212509] rounded-3xl py-15 mb-8">
        <h1 className="text-8xl font-jacquard [text-shadow:3px_3px_0px_#EA6544] flex items-center justify-center">Shannon J. Gray</h1>
      </div>
      
      {/* Rest of your page content */}
      <div className="text-center mb-15">
      <p className="font-mono text-lg text-[#">Welcome! <br></br>
      I’m Shannon Gray; most of my friends call me Gray.
      I am a creative researcher who likes photography, sewing, cooking, 
      and finding opportunities to learn while expressing myself. <br></br>
      This home page is a place for me to store my inspirations and creations.
      I hope to put together a collection of beautiful things for people to 
      stumble across. 
      I would love to know what stands out to you :)  
      </p>
      </div>

      {/* Gallery Section */}
    <section className="mt-12">
        <h2 className="text-3xl font-bold mb-6">Explore</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <a 
              key={item.title}
              href={item.link}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow"
            >
              <img 
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition-all flex items-center justify-center">
                <h3 className="text-white text-2xl font-bold">{item.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </section>
  </main>
  )
}