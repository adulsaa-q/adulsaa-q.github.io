import Link from "next/link";

import { contact, contactEmail } from "@/content/contact";
import { projects } from "@/content/projects";
import { textLang } from "@/lib/i18n";
import { AtmosphereChart, atmosphereFor } from "@/components/media/atmosphere-pane";
import styles from "./home.module.css";

const selectedSlugs = ["helio-strap", "ecommerce-sales-pipeline", "finance-etl-pipeline"] as const;
const selected = selectedSlugs.map((slug) => {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Missing selected project: ${slug}`);
  return project;
});

const hooks: Record<string, string> = {
  "helio-strap": "A wearable export becomes a lake, a read model, and a morning brief.",
  "ecommerce-sales-pipeline": "Marketplace exports, brought into one reporting model.",
  "finance-etl-pipeline": "A statement pipeline that keeps amounts off the page.",
};

const paneClass: Record<string, string> = {
  "helio-strap": styles.paneTeal,
  "ecommerce-sales-pipeline": styles.paneGold,
  "finance-etl-pipeline": styles.paneViolet,
};

const services = [
  { title: "Reporting people can use", text: "Bring scattered exports into a Power BI model with consistent measures and clear reporting views.", tools: "Power BI · Power Query · DAX" },
  { title: "A stronger data foundation", text: "Connect tables, define the grain, and make SQL analysis traceable to the question it answers.", tools: "SQL · PostgreSQL · Data modeling" },
  { title: "Less repetitive data work", text: "Turn recurring file handling into a pipeline with validation, failure handling, and a useful handover.", tools: "Python · ETL · Automation" },
];

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className={`page-shell ${styles.home}`}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.ghost} aria-hidden="true">Q</div>
        <div className={styles.introduction}>
          <p className={styles.eyebrow}>Adul Sa-a / Q · Data, BI &amp; Automation · Bangkok</p>
          <h1 id="home-title">
            Clearer data.
            <br />
            <em>Useful systems.</em>
          </h1>
          <p className={styles.lead}>I turn messy operational data into systems people can actually use.</p>
          <p className={styles.description}>Power BI reporting, SQL models, and automation—from the source files to the decisions they support.</p>
          <p className={styles.thai} lang="th">เปลี่ยนข้อมูลที่กระจัดกระจาย ให้เป็นระบบที่เข้าใจและนำไปใช้ได้จริง</p>
          <div className={styles.actions}>
            <Link className={styles.line} href="#selected-work">Selected work</Link>
            <Link href="/contact">Write to me</Link>
          </div>
          <p className={styles.location}>Based in Bangkok · UTC+7</p>
        </div>
      </section>


      <section className={styles.bento} aria-label="At a glance">
        <article>
          <p className={styles.eyebrow}>Identity</p>
          <h2>Adul Sa-a / Q</h2>
          <p>Data, BI and automation. Built in Bangkok, written so the next person can follow the work.</p>
        </article>
        <article>
          <p className={styles.eyebrow}>Now</p>
          <h2>Available for selected work</h2>
          <p>Bangkok · UTC+7. I take on a few reporting, modeling, and pipeline engagements at a time.</p>
        </article>
        <article>
          <p className={styles.eyebrow}>Toolkit</p>
          <h2>Power BI, SQL, Python</h2>
          <p>Power Query and DAX for reporting models. PostgreSQL and Python when the work needs a pipeline.</p>
        </article>
      </section>
      <section className={styles.work} aria-labelledby="selected-work">
        <div className={styles.sectionHeading}>
          <h2 id="selected-work">Selected systems</h2>
          <p className={styles.asideNote}>Demonstration artifacts · synthetic figures</p>
        </div>
        {selected.map((project, index) => {
          const lead = project.artifacts.find((item) => item.src);
          const isSimulated = project.evidence.some((item) => item.class === "SIMULATED");
          return (
            <article
              id={`project-${project.slug}`}
              data-project-entry={project.slug}
              data-presentation={index === 0 ? "dashboard-plate" : "analytics-application"}
              className={styles["lumen-row"]}
              key={project.slug}
            >
              <div className={styles.idx}>{String(index + 1).padStart(2, "0")}</div>
              <div className={styles.copy}>
                <p className={styles.eyebrow}>0{index + 1} / {project.kind}</p>
                <h3>{project.name}</h3>
                <p className={styles.projectName}>{project.name}</p>
                <p lang={textLang(project.displayTitle)}>{project.displayTitle}</p>
                <p>{hooks[project.slug] ?? project.summary}</p>
                <p className={styles.problem}>{project.problem}</p>
                <div className={styles.result}>
                  <h4>What the system enables</h4>
                  <p>{project.impact}</p>
                </div>
                <span
                  className="scope-label"
                  data-scope-label={isSimulated ? "simulated" : project.status === "EXPERIMENTAL" ? "experimental" : "verified"}
                >
                  {isSimulated ? "Simulated / demonstration scope" : project.status === "EXPERIMENTAL" ? "Experimental" : "Public implementation"}
                </span>
                <div className={styles.actions}>
                  <Link className="text-link" href={`/work/${project.slug}`}>Read case study</Link>
                  {project.repository ? (
                    <a className="text-link text-link--muted" href={project.repository} target="_blank" rel="noopener noreferrer">GitHub source</a>
                  ) : (
                    <span className="text-link text-link--muted">Source is private</span>
                  )}
                </div>
              </div>
              <div className={`${styles.pane} ${paneClass[project.slug] ?? styles.paneTeal}`}>
                {lead?.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="sr-only" src={lead.src} alt={lead.alt} width={640} height={168} />
                ) : null}
                <AtmosphereChart {...atmosphereFor(project.slug)} />
              </div>
            </article>
          );
        })}
        <div className={styles.sectionEnd}>
          <p>More pipelines, internal tools, and implementation details.</p>
          <Link className="text-link" href="/work">Explore all work</Link>
        </div>
        <p className={styles.relatedWork}>How I organize AI-assisted engineering: <Link href="/work/ai-command-center">AI Command Center</Link>. Browse the full source collection on <a href="https://github.com/adulsaa-q" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>
      </section>

      <section className={styles.services} aria-labelledby="services-title">
        <div className={styles.sectionHeading}>
          <h2 id="services-title">Start with the problem you need to solve.</h2>
          <Link className="text-link" href="/services">How to work with me</Link>
        </div>
        <div className={styles.serviceGrid}>
          {services.map((service, index) => (
            <article className="home-service" key={service.title}>
              <span className={styles.eyebrow}>0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <p className={styles.tools}>{service.tools}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.about} aria-labelledby="about-title">
        <p className={styles.eyebrow}>The person behind the work</p>
        <div>
          <h2 id="about-title">I’m Q. I care about what happens after the dashboard.</h2>
          <p>Can someone explain the number? Find the source? Rerun the process when a file changes? Those questions shape how I build.</p>
          <p>My work connects reporting, data modeling, and focused automation. I make the decisions visible so the next person can understand and maintain the system.</p>
          <div className={styles.actions}>
            <Link className="text-link" href="/about">More about me</Link>
            <Link className="text-link text-link--muted" href="/method">How I approach a project</Link>
          </div>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="contact-title">
        <p className={styles.eyebrow}>Contact</p>
        <h2 id="contact-title">What would you like<br />your data to do better?</h2>
        <p>For a project, a role, or a technical conversation, tell me what you’re working on.</p>
        <a className={styles.email} href={`mailto:${contactEmail}`}>{contactEmail} <span aria-hidden="true">↗</span></a>
        <div className={styles.actions}>
          <a className="text-link" href={contact.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="text-link" href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <span className={styles.location}>Bangkok · UTC+7</span>
        </div>
      </section>
    </main>
  );
}
