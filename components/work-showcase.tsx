const projects = [
  { image: "/projects/shingle-after-1.jpg", label: "Architectural Shingle Replacement" },
  { image: "/projects/fwave-aerial.jpg", label: "F-Wave Specialty Shingles" },
  { image: "/projects/low-slope-after.jpg", label: "Low-Slope Roof Repair" },
  { image: "/projects/repair-final.jpg", label: "Roof Inspection" },
  { image: "/projects/portfolio-chimney.jpg", label: "Chimney Flashing Repair" },
  { image: "/projects/portfolio-gutters.jpg", label: "Gutters" },
  { image: "/projects/commercial-storage-units.jpg", label: "Commercial Roofing" },
  { image: "/projects/siding-p2-after-featured.jpg", label: "Siding" },
  { image: "/projects/decking-finished.jpg", label: "Full Tear-Off & Replacement" },
];

export function WorkShowcase() {
  return (
    <section id="work" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-2">Our Portfolio</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-semibold text-foreground tracking-tight text-balance">
            See our craftsmanship
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="group">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-secondary">
                <img
                  src={project.image}
                  alt={project.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-3 text-center">{project.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
