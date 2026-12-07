const skills = [
  ["Languages", "Java, Python, TypeScript, JavaScript"],
  ["Frontend", "React, Next.js, HTML, CSS, Tailwind CSS"],
  ["Backend", "Spring Boot, Node.js, Express.js"],
  ["Databases", "PostgreSQL, MySQL, Supabase"],
  ["Tools & Technologies", "Docker, Git, Vite, Maven, VS Code, Figma"],
];

const projects = [
  { name: "Seekr — Java Search Engine", tags: "Java • Spring Boot • PostgreSQL • Docker • Next.js", points: ["Built a fast and efficient search engine with custom inverted index, TF-IDF and BM25 ranking algorithms.", "Implemented web crawling and search API for accurate results."] },
  { name: "RouteWise — Travel Planning Application", tags: "Next.js • TypeScript • Supabase", points: ["Developed a travel planner with interactive maps, trip itineraries, and expense tracking.", "Enabled user authentication, budget management, and trip management."] },
  { name: "TaskBoard — Task Management App", tags: "React • TypeScript • Vite", points: ["Created a minimal and intuitive task manager with persistent storage.", "Implemented customizable interface for better productivity."] },
  { name: "Math AI — AI-Powered Mathematics Project", tags: "Python", points: ["Built an AI-powered math assistant to help with mathematical queries and problem solving."] },
];

export default function CVPage() {
  return (
    <main className="cv-shell">
      <div className="cv-toolbar"><a href="/">← Back to portfolio</a><button onClick={undefined} className="print-button" type="button">Use browser menu → Print → Save as PDF</button></div>
      <article className="resume">
        <header className="resume-hero">
          <div className="hero-leaf left-leaf">❧</div><div className="hero-leaf right-leaf">❧</div>
          <h1>Nahin Adeel</h1><h2>Software Developer</h2>
          <p>Building smart, user-focused solutions<br/>with code and creativity.</p>
        </header>
        <div className="resume-grid">
          <aside className="resume-sidebar">
            <section><h3>✉ Contact</h3><p>✉ nahinadeel5@gmail.com</p><p>⌖ Pakistan</p><p>▣ linkedin.com/in/nahin-adeel</p><p>◉ github.com/nahinadeel5</p><p>☎ 03153379273</p></section>
            <section><h3>⚙ Technical Skills</h3>{skills.map(([label,value])=><div className="skill-group" key={label}><b>{label}</b><p>{value}</p></div>)}</section>
            <section><h3>🎓 Education</h3><p><b>BS Information Technology</b><br/>Virtual University of Pakistan<br/>Oct 2025 – Nov 2029 (Expected)<br/>CGPA: 3.0 – 3.5</p><p><b>Intermediate</b><br/>Government Degree Girls College<br/>Aug 2023 – Jul 2025</p></section>
            <section><h3>◎ Languages</h3><p>English – Fluent<br/>Urdu – Native</p></section>
            <section><h3>♥ Interests</h3><p>Coding • AI • Web Development<br/>Travel • Reading • Fitness</p></section>
          </aside>
          <div className="resume-main">
            <section><h3 className="section-title">★ Professional Summary</h3><p>Passionate and detail-oriented Software Developer with hands-on experience building innovative web applications and AI-powered tools. Skilled in full-stack development, search algorithms, and modern technologies. Eager to contribute to impactful projects and grow as a developer in a challenging environment.</p></section>
            <section><h3 className="section-title">▣ Projects</h3>{projects.map(project=><div className="project" key={project.name}><div className="project-heading"><b>{project.name}</b><small>{project.tags}</small></div><ul>{project.points.map(point=><li key={point}>{point}</li>)}</ul></div>)}</section>
            <section><h3 className="section-title">▣ Experience</h3><div className="project-heading"><b>Freelance Developer</b><small>2024 – Present</small></div><ul><li>Developed web applications, contributed to open-source projects, and provided coding solutions for clients.</li><li>Gained hands-on experience in full-stack development and problem solving.</li></ul></section>
            <section><h3 className="section-title">🏆 Achievements</h3><ul><li>Successfully built and deployed multiple full-stack projects, showcasing strong development and problem-solving skills.</li><li>Consistently improved skills in Java, Python, and modern web technologies.</li></ul></section>
            <section><h3 className="section-title">★ Key Strengths</h3><div className="strengths"><span>✓ Problem Solving</span><span>✓ Full-Stack Development</span><span>✓ AI & Data Handling</span><span>✓ Clean & Scalable Code</span><span>✓ Continuous Learning</span></div></section>
            <footer>Let’s build something amazing together. ♡</footer>
          </div>
        </div>
      </article>
      <style>{`
        *{box-sizing:border-box}.cv-shell{min-height:100vh;background:#f4eafa;padding:24px 14px 48px;color:#211735;font-family:Georgia,'Times New Roman',serif}.cv-toolbar{max-width:1000px;margin:0 auto 16px;display:flex;justify-content:space-between;align-items:center;gap:12px;font:13px Arial,sans-serif}.cv-toolbar a{color:#573477;text-decoration:none}.print-button{border:0;background:#58347a;color:#fff;border-radius:20px;padding:10px 16px;font-size:12px}.resume{max-width:1000px;margin:auto;background:#fffaff;box-shadow:0 12px 40px #53316a24;border-radius:10px;overflow:hidden}.resume-hero{position:relative;text-align:center;padding:34px 20px 22px;background:linear-gradient(120deg,#eee2fa,#fffaff 48%,#e9dcf6);border-bottom:5px solid #d5bce9;overflow:hidden}.resume-hero h1{font-size:clamp(38px,6vw,64px);line-height:1;margin:0;color:#24133e;font-weight:500;letter-spacing:-2px}.resume-hero h2{font:700 18px Arial,sans-serif;letter-spacing:7px;margin:12px 0 10px;color:#3d2a53}.resume-hero p{font-size:16px;font-style:italic;margin:0;color:#433451}.hero-leaf{position:absolute;color:#9c7ac0;font-size:100px;opacity:.45;top:5px}.left-leaf{left:12px}.right-leaf{right:12px;transform:scaleX(-1)}.resume-grid{display:grid;grid-template-columns:30% 70%}.resume-sidebar{background:#f0e5f8;padding:22px 20px}.resume-sidebar section,.resume-main section{margin-bottom:19px}.resume-sidebar h3{font-size:19px;color:#28183f;margin:0 0 10px;padding-bottom:7px;border-bottom:1px solid #bda2d2}.resume-sidebar p{font-size:13px;line-height:1.45;margin:5px 0;overflow-wrap:anywhere}.skill-group{margin:8px 0}.skill-group b{display:inline-block;background:#ddc7ee;border-radius:14px;padding:3px 10px;font-size:12px}.skill-group p{margin:4px 0 0 8px}.resume-main{padding:22px 26px}.section-title{font-size:18px;color:#fff;background:#67418a;border-radius:18px;padding:5px 15px;display:inline-block;margin:0 0 10px}.resume-main p,.resume-main li{font-size:13px;line-height:1.35}.resume-main ul{padding-left:18px;margin:4px 0 0}.project{margin:0 0 13px}.project-heading{display:flex;justify-content:space-between;gap:8px;align-items:center}.project-heading b{font-size:14px}.project-heading small{font:10px Arial,sans-serif;background:#eee2f6;border-radius:14px;padding:4px 8px;white-space:nowrap}.project ul{margin-top:4px}.strengths{display:flex;flex-wrap:wrap;gap:7px}.strengths span{background:#eadcf4;border-radius:18px;padding:6px 12px;font:12px Arial,sans-serif}.resume-main footer{text-align:center;font-style:italic;margin-top:28px;padding:12px;border-top:1px solid #c6addb;color:#52366b}@media(max-width:680px){.resume-grid{grid-template-columns:1fr}.resume-sidebar{padding:18px 22px}.resume-main{padding:20px}.project-heading{align-items:flex-start;flex-direction:column}.resume-hero h2{letter-spacing:4px}.hero-leaf{font-size:60px}.cv-toolbar{flex-wrap:wrap}}@media print{.cv-shell{padding:0;background:#fff}.cv-toolbar{display:none}.resume{box-shadow:none;border-radius:0;max-width:none}.resume-hero,.resume-sidebar,.section-title,.skill-group b,.strengths span{-webkit-print-color-adjust:exact;print-color-adjust:exact}.resume-grid{grid-template-columns:30% 70%}.resume{break-inside:avoid}@page{size:A4;margin:8mm}}
      `}</style>
    </main>
  );
}