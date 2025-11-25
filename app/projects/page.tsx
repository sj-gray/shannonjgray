export default function Projects() {
  const projects = [
    {
      title: "Sewing",
      image: "/images/sewing.jpg",
      description: "Currently working on a quilted jacket and some tote bags",
      link: "/blog/sewing-projects" // Optional for now
    },
    {
      title: "Photography",
      image: "/images/photography.jpg",
      description: "Capturing artwork, walks, events, and whatever piques my interest",
      link: null
    },
    {
      title: "Video Essays",
      image: "/images/essays.jpg",
      description: "Experimenting with watercolor landscapes",
      link: null
    },
    {
      title: "Complex Systems",
      image: "/images/complex.jpg",
      description: "Casually exploring complex systems and emergent behavior for research & coding fun",
      link: null
    }
  ]

  return (
    <div className="min-h-full bg-burnt text-[#E2E4DD]">
      <main className="max-w-6xl mx-auto py-8">
        <div className="flex font-bold mb-18 px-8 bg-[#7BB2E3] py-3">
        <h1 className="text-4xl font-ps2p">My Projects</h1>
        </div>
        <div className="grid grid-cols-1 gap-20">
          {projects.map((project) => (
            <div 
              key={project.title}
              className="group relative overflow-hidden shadow-sm h-100 cursor-pointer"
            >
              {/* Project Image */}
              <img 
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              
              {/* Overlay - appears on hover */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-80 transition-all duration-300 flex flex-col items-center justify-center p-6">
                <h2 className="text-white text-3xl font-bold mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.title}
                </h2>
                <p className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-0">
                  {project.description}
                </p>
                
                {/* Optional: Show link if it exists */}
                {project.link && (
                  <a 
                    href={project.link}
                    className="mt-4 text-blue-300 underline opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-0 hover:text-blue-200"
                  >
                    Read more →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}