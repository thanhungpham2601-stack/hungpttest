import React from 'react';

const TechStack: React.FC = () => {
  const stack = [
    { name: "React", category: "Frontend" },
    { name: "TypeScript", category: "Language" },
    { name: "Node.js", category: "Backend" },
    { name: "Tailwind", category: "Styling" },
    { name: "MongoDB", category: "Database" },
    { name: "Next.js", category: "Framework" },
    { name: "Docker", category: "DevOps" },
    { name: "Gemini API", category: "AI" },
  ];

  return (
    <section id="stack" className="py-20 relative">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Tech Stack</h2>
          <div className="h-1 w-20 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stack.map((tech, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between hover:bg-white/10 transition-colors">
              <span className="font-medium text-lg">{tech.name}</span>
              <span className="text-xs text-gray-400 bg-black/20 px-2 py-1 rounded">{tech.category}</span>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-secondary to-primary rounded-2xl p-8 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left">
                <h3 className="text-2xl font-bold mb-2">Need a Fullstack Project?</h3>
                <p className="text-gray-400">I can help you build your next MVP or scale your existing product.</p>
            </div>
            <a href="mailto:contact@hungpt38.dev" className="whitespace-nowrap bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors">
                Contact Me
            </a>
        </div>
      </div>
    </section>
  );
};

export default TechStack;