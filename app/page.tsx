import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { BrandMark, HeroArt } from '@/components/identity';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';


// Home page as a board paper: a left agenda (table of contents) beside numbered agenda items,
// the scope as resolutions and a minutes-style sign-off at the foot.
export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;
  const paperNo = String(site.number).padStart(2, '0');
  const agenda = [
    { href: '#paper-problem', label: 'โจทย์ที่ต้องทำให้เห็นชัด' },
    { href: '#offer', label: site.offer },
    { href: '#paper-resolutions', label: 'ขอบเขตตั้งต้น' },
    { href: '#flow', label: 'ขั้นตอนทำงาน' },
    { href: '#readiness', label: 'สถานะที่พูดได้ตรง ๆ' },
  ];

  return (
    <div className={`site-shell archetype-${site.design.archetype} paper-shell`} data-site={site.slug}>
      <header className="site-header paper-header">
        <a className="brand" href="#top">
          <BrandMark />
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
      </header>

      <main id="main-content" className="paper-main">
        <div id="top" className="paper-title">
          <p className="paper-mark" lang="en"><span>BOARD PAPER {paperNo}</span><span>REV 01</span></p>
          <h1><LangText text={site.promise} /></h1>
          <p className="paper-thesis"><LangText text={site.design.thesis} /></p>
          <dl className="paper-particulars">
            <div><dt>สำหรับใคร</dt><dd>{site.buyer}</dd></div>
            <div><dt>เริ่มจาก</dt><dd>{site.offer}</dd></div>
            <div><dt>สถานะ</dt><dd>{readiness.label}</dd></div>
          </dl>
          <div className="hero-actions">
            <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
            {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
          </div>
          {/* No portfolio link here: agenda item 5 holds the page's one link to it (pSEO plan). */}
          {locked ? <p className="locked-note">{site.fit}</p> : null}
          <Link className="pseo-home-link" href={servicePath}>ดู service page <span aria-hidden="true">↗</span></Link>
        </div>

        <aside className="paper-agenda" aria-labelledby="paper-agenda-title">
          <p id="paper-agenda-title" className="paper-agenda-title" lang="en">AGENDA</p>
          <nav aria-label="วาระในหน้านี้">
            <ol>
              {agenda.map((item, index) => <li key={item.href}><a href={item.href}><span aria-hidden="true">{index + 1}</span><LangText text={item.label} /></a></li>)}
            </ol>
          </nav>
        </aside>

        <div className="paper-items">
          <section className="paper-item" aria-labelledby="paper-problem">
            <span className="paper-no" aria-hidden="true">1</span>
            <div>
              <h2 id="paper-problem">โจทย์ที่ต้องทำให้เห็นชัด</h2>
              <p className="paper-lede">{site.problem}</p>
            </div>
          </section>

          <section id="offer" className="paper-item" aria-labelledby="paper-offer">
            <span className="paper-no" aria-hidden="true">2</span>
            <div>
              <h2 id="paper-offer">{site.offer}</h2>
              <p className="paper-body">{site.offerDetail}</p>
              <figure className="paper-exhibit">
                <span className="paper-exhibit-tag" lang="en">EXHIBIT A</span>
                <HeroArt />
                <figcaption className="artifact-caption" lang="en">{site.design.artifactCaption}</figcaption>
              </figure>
              <dl className="paper-notes">
                <div><dt>สิ่งที่ต้อง build</dt><dd>{site.asset}</dd></div>
                <div><dt>fit ตอนนี้</dt><dd>{site.fit}</dd></div>
              </dl>
            </div>
          </section>

          <section className="paper-item" aria-labelledby="paper-resolutions">
            <span className="paper-no" aria-hidden="true">3</span>
            <div>
              <h2 id="paper-resolutions">ขอบเขตตั้งต้น</h2>
              <ol className="paper-resolutions">
                {site.scope.map((item, index) => <li key={item}><span lang="en">RESOLUTION 3.{index + 1}</span><strong><LangText text={item} /></strong></li>)}
              </ol>
            </div>
          </section>

          <section id="flow" className="paper-item flow-section" aria-labelledby="flow-title">
            <span className="paper-no" aria-hidden="true">4</span>
            <div>
              <h2 id="flow-title">ขั้นตอนทำงาน</h2>
              <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
            </div>
          </section>

          <section id="readiness" className="paper-item paper-readiness" aria-labelledby="paper-readiness">
            <span className="paper-no" aria-hidden="true">5</span>
            <div>
              <h2 id="paper-readiness">สถานะที่พูดได้ตรง ๆ</h2>
              <p className="paper-body">หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p>
              <div className="readiness-note">
                <strong>{readiness.label}</strong>
                <p>{readiness.note}</p>
                {/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}
                <a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="site-footer paper-footer">
        <p className="paper-minutes" lang="en" aria-hidden="true"><span>END OF PAPER {paperNo}</span><span>REV 01</span></p>
        <span>SE / {site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks />
      </footer>
    </div>
  );
}
