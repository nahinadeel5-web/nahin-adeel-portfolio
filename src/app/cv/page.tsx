export default function CVPage() {
  return (
    <main style={{ maxWidth: 850, margin: "32px auto", padding: "40px", color: "#2d193e", background: "#fffdfb", fontFamily: "Arial, sans-serif", lineHeight: 1.55 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 20, alignItems: "start", borderBottom: "3px solid #75409a", paddingBottom: 18 }}>
        <div><h1 style={{ margin: 0, fontSize: 36, color: "#421e5b" }}>Nahin Adeel</h1><p style={{ margin: "6px 0", color: "#75409a", fontWeight: 700 }}>Software Developer · BS Information Technology Student</p></div>
        <button onClick={() => window.print()} style={{ border: 0, borderRadius: 24, background: "#421e5b", color: "white", padding: "12px 18px", cursor: "pointer" }}>Print / Save as PDF</button>
      </div>
      <p>Karachi, Pakistan · 03153379273 · nahinadeel5@gmail.com<br/>GitHub: github.com/nahinadeel5-web · LinkedIn: linkedin.com/in/nahin-adeel</p>
      <section><h2>Profile</h2><p>Information Technology student and developer interested in building useful web applications and software. Hands-on experience with frontend and backend development, Python, Java, AI-assisted tools, databases and SEO content writing.</p></section>
      <section><h2>Education</h2><p><b>BS Information Technology</b> — Virtual University of Pakistan<br/>October 2025 – Expected November 2029</p><p><b>Intermediate</b> — Government Degree Girls College, Gulistan-e-Jauhar Block 13<br/>August 2023 – July 2025</p></section>
      <section><h2>Technical Skills</h2><p>Python · Java · JavaScript · TypeScript · React · Next.js · Node.js · HTML · CSS · Tailwind CSS · Supabase · MySQL · PostgreSQL · Spring Boot · Docker · SEO Writing</p></section>
      <section><h2>Selected Projects</h2>
        <p><b>Seekr</b> — Java-based search engine with web crawling, inverted indexing, TF-IDF/BM25 ranking and PostgreSQL persistence.</p>
        <p><b>RouteWise</b> — Travel planning application for trip organisation, itineraries, destination maps and budget management.</p>
        <p><b>Math AI</b> — Python-powered mathematics assistant.</p>
        <p><b>TaskBoard</b> — React and TypeScript task management application with browser-based persistence.</p>
      </section>
      <style>{`body{background:#f7eff9;margin:0}@media print{body{background:white}main{margin:0!important;padding:24px!important;max-width:none!important}button{display:none!important}section{break-inside:avoid}}h2{font-size:16px;color:#75409a;border-bottom:1px solid #eadcf2;padding-bottom:5px;margin:22px 0 8px}p{font-size:13px;margin:7px 0}`}</style>
    </main>
  );
}