import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-secondary/20 border-y border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-display font-bold mb-8 text-white">Về Hungpt38</h2>
        
        <div className="bg-primary/50 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-xl">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="shrink-0 relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-accent to-purple-500 p-1">
                <div className="w-full h-full rounded-full bg-primary flex items-center justify-center overflow-hidden">
                   <span className="text-4xl">👨‍💻</span>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-success text-primary text-xs font-bold px-2 py-1 rounded-full border border-primary">
                Open to work
              </div>
            </div>

            <div className="text-left space-y-4">
              <p className="text-lg text-gray-300 leading-relaxed">
                Chào mọi người, mình là <span className="text-accent font-bold">Hưng (Hungpt38)</span>.
              </p>
              <p className="text-gray-400">
                Mình là một <strong>Fullstack Developer</strong> với niềm đam mê mãnh liệt trong việc xây dựng các ứng dụng web hiệu năng cao và trải nghiệm người dùng mượt mà.
              </p>
              <p className="text-gray-400">
                Sở trường của mình là giải quyết các bài toán khó và viết code sạch (clean code). Khi không code, mình thường chơi game hoặc đi tìm quán cafe ngon.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;