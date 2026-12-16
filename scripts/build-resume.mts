/**
 * Renders public/resume/Harsh_Mishra_Resume.pdf from src/content/site.ts,
 * so the downloadable résumé and the website always say the same thing.
 *
 *   npm run resume
 *
 * Needs Node 23.6+ (runs TypeScript directly) and Google Chrome or Chromium.
 * Set CHROME_PATH if Chrome is not in the default macOS/Linux location.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { experience, projects, site, skills } from "../src/content/site.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", site.resumePath);

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const s2 = experience.find((e) => e.org === "S2")!;
const infosec = experience.find((e) => e.org === "Infosec Society")!;
// The funding agent is already under S2 experience; Flodo gets one line to keep the page count at one.
const resumeProjects = projects.filter((p) => p.slug !== "funding-agent");
const highlightsFor = (slug: string) => (slug === "flodo" ? 1 : 2);
const skillLine = (name: string) => skills.find((g) => g.name === name)!.items.join(", ");

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${esc(site.name)} | Résumé</title>
<style>
  @page { size: A4; margin: 9.5mm 12mm; }
  * { box-sizing: border-box; }
  body { font: 9pt/1.33 "Helvetica Neue", Helvetica, Arial, sans-serif; color: #14161b; margin: 0; }
  h1 { font: 600 21pt/1 Georgia, "Times New Roman", serif; margin: 0; letter-spacing: -0.2pt; }
  .sub { margin-top: 4pt; color: #383d48; }
  .sub a { color: #a33412; text-decoration: none; }
  h2 { font-size: 7.8pt; letter-spacing: 1.2pt; text-transform: uppercase; color: #a33412; margin: 9pt 0 3.5pt; padding-bottom: 2pt; border-bottom: 0.6pt solid #c9c1b1; }
  .row { display: flex; justify-content: space-between; gap: 12pt; align-items: baseline; }
  .muted { color: #575d6b; }
  .date { color: #575d6b; white-space: nowrap; font-size: 8.6pt; }
  ul { margin: 2pt 0 0; padding-left: 12pt; }
  li { margin: 1.1pt 0; }
  p { margin: 0; }
  .skills p { margin: 1.2pt 0; }
  b { font-weight: 600; }
  .proj { margin-top: 4pt; }
</style></head><body>
  <h1>${esc(site.name)}</h1>
  <p class="sub">Backend Software Engineer · <a href="mailto:${site.email}">${site.email}</a> · <a href="tel:${site.phone.tel}">${esc(site.phone.display)}</a></p>
  <p class="sub" style="margin-top:2pt"><a href="${site.github}">github.com/${site.githubHandle}</a> · <a href="${site.linkedin}">linkedin.com/in/${site.linkedinHandle}</a> · <a href="${site.url}/">${esc(site.url.replace(/^https?:\/\//, ""))}</a></p>

  <h2>Summary</h2>
  <p>Backend software engineer at S2 (one-year internship, full-time since July 2025) building Python, Django and FastAPI services, PostgreSQL data systems and AWS/GCP deployments. Builds and runs LLM-backed data procurement agents in daily production, with validated outputs, fallbacks and deterministic scoring.</p>

  <h2>Skills</h2>
  <div class="skills">
    <p><b>Languages:</b> ${esc(skillLine("Languages"))}</p>
    <p><b>Backend:</b> ${esc(skillLine("Backend"))}</p>
    <p><b>Databases:</b> ${esc(skillLine("Databases"))}</p>
    <p><b>AI / LLM:</b> ${esc(skillLine("AI / LLM"))}</p>
    <p><b>Data &amp; Automation:</b> ${esc(skillLine("Data & Automation"))}</p>
    <p><b>Cloud &amp; DevOps:</b> ${esc(skillLine("Cloud & DevOps"))}</p>
    <p><b>Testing &amp; Monitoring:</b> ${esc(skillLine("Testing & Monitoring"))}</p>
  </div>

  <h2>Experience</h2>
  ${s2.roles.map((r) => `<div class="row"><p><b>${esc(r.title)}</b>, S2</p><p class="date">${esc(r.period)}</p></div>`).join("")}
  <ul>
    ${s2.points.map((p) => `<li>${esc(p)}</li>`).join("")}
    ${(s2.projects ?? []).map((p) => `<li><b>${esc(p.name)}:</b> ${esc(p.text)}</li>`).join("")}
  </ul>
  <div class="row" style="margin-top:6pt"><p><b>${esc(infosec.roles[0].title)}</b>, Infosec Society, IIIT Bhubaneswar</p><p class="date">${esc(infosec.roles[0].period)}</p></div>
  <ul><li>${esc(infosec.points.join(" "))}</li></ul>

  <h2>Projects</h2>
  ${resumeProjects
    .map(
      (p) => `<div class="proj"><div class="row"><p><b>${esc(p.name)}</b> <span class="muted">| ${esc(p.stack.slice(0, 6).join(", "))}</span></p><p class="date">${esc(p.status.label)}</p></div>
      ${p.repo ? `<p class="muted"><a style="color:inherit;text-decoration:none" href="${p.repo}">${esc(p.repo.replace("https://", ""))}</a></p>` : ""}
      <ul>${p.highlights.slice(0, highlightsFor(p.slug)).map((h) => `<li>${esc(h)}</li>`).join("")}</ul></div>`,
    )
    .join("")}

  <h2>Education</h2>
  <div class="row"><p><b>B.Tech, Computer Science &amp; Engineering</b>, IIIT Bhubaneswar · CGPA 7.67</p><p class="date">2025</p></div>

  <h2>Achievements</h2>
  <ul>
    <li>Ranked 206 of 20,000+ participants in the CySecK Capture The Flag competition (IISc and Cisco). Certified in Ethical Hacking.</li>
  </ul>
</body></html>`;

const chrome =
  process.env.CHROME_PATH ||
  ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find(existsSync);
if (!chrome) throw new Error("Chrome not found; set CHROME_PATH.");

const dir = mkdtempSync(join(tmpdir(), "resume-"));
const htmlPath = join(dir, "resume.html");
writeFileSync(htmlPath, html);
mkdirSync(dirname(out), { recursive: true });
execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--print-to-pdf=${out}`, `file://${htmlPath}`], {
  stdio: "ignore",
});
console.log(`Wrote ${out}`);
