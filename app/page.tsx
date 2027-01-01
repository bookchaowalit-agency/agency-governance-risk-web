import { Fragment } from 'react';
import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';

const registerColumns = ['ข้อที่', 'เรื่อง', 'ต้องระบุ'] as const;

function RegisterLabel({ column }: Readonly<{ column: 0 | 1 | 2 }>) {
  return <b className="boardpaper-label" aria-hidden="true">{registerColumns[column]}</b>;
}

// A browser may break a line inside this word when the heading is tight; the span keeps it on one line.
const wholeWord = 'หลักฐาน';

function PromiseText() {
  return site.promise.split(wholeWord).map((part, index) => (
    <Fragment key={index}>{index > 0 ? <span className="whole-word">{wholeWord}</span> : null}<LangText text={part} /></Fragment>
  ));
}

function Artifact() {
  const labels = site.scopeLabels.slice(0, 4);

  switch (site.design.motif as string) {
    case 'editorial':
      return <div className="artifact artifact-editorial" aria-hidden="true"><span>NO. {String(site.number).padStart(2, '0')} / role scorecard</span><strong>Role scorecard</strong><ol className="editorial-rows"><li>ผลลัพธ์ที่ role ต้องส่ง</li><li>หลักฐานที่ใช้ตัดสินแต่ละข้อ</li><li>ผู้ตัดสินใจและจุดส่งต่อ</li></ol><i /><em>fit / proof / handoff</em></div>;
    case 'terminal':
      return <div className="artifact artifact-terminal" aria-hidden="true"><div className="terminal-top">READINESS_CONSOLE</div>{labels.map((label, index) => <div className="terminal-row" key={label}><span>{String(index + 1).padStart(2, '0')}</span><strong>{label}</strong><i /></div>)}<small>status: inspectable</small></div>;
    case 'blueprint':
      return <div className="artifact artifact-blueprint" aria-hidden="true"><span className="blueprint-axis blueprint-axis-x" /><span className="blueprint-axis blueprint-axis-y" /><span className="blueprint-node node-a" /><span className="blueprint-node node-b" /><span className="blueprint-node node-c" /><span className="blueprint-label label-a">ฐานเดิม</span><span className="blueprint-label label-b">ต้นแบบ</span><span className="blueprint-label label-c">ตรวจรับ</span><strong>ONE WORKFLOW</strong><small>baseline → prototype → acceptance</small></div>;
    case 'boardpaper':
      // Explicit ARIA roles: the grid and card layouts must not change what a screen reader gets. The header row is
      // for screen readers; the same words sit in each cell as visible labels when the rows become cards.
      return (
        <div className="artifact artifact-boardpaper">
          <div className="boardpaper-head"><strong id="register-title">ทะเบียนควบคุม</strong><span aria-hidden="true">REV / 01</span></div>
          <div role="table" aria-labelledby="register-title">
            <div className="boardpaper-columns" role="row">{registerColumns.map((column) => <span role="columnheader" key={column}>{column}</span>)}</div>
            {labels.map((label, index) => (
              <div className="boardpaper-row" role="row" key={label}>
                <span role="cell"><RegisterLabel column={0} />0{index + 1}</span>
                <strong role="rowheader"><RegisterLabel column={1} />{label}</strong>
                <i role="cell"><RegisterLabel column={2} />ผู้ดูแล / หลักฐาน</i>
              </div>
            ))}
          </div>
        </div>
      );
    case 'dealroom':
      return <div className="artifact artifact-dealroom" aria-hidden="true"><div className="dealroom-ticker"><strong>FACT</strong><span>ASSUMPTION</span><em>GAP</em></div><div className="dealroom-bars"><i><b>ข้อเท็จจริง</b></i><i><b>สมมติฐาน</b></i><i><b>ช่องว่าง</b></i></div><small>DILIGENCE / TRACEABLE</small></div>;
    case 'fieldmanual':
      return <div className="artifact artifact-fieldmanual" aria-hidden="true"><div className="fieldmanual-stamp">FIELD<br />CHECK</div><div className="fieldmanual-route"><i /><i /><i /><i /></div><strong>ASSET / RISK / ACCEPTANCE</strong><small>HANDOFF MAP — REV A</small></div>;
    case 'labnote':
      return <div className="artifact artifact-labnote" aria-hidden="true"><span className="lab-orbit orbit-one" /><span className="lab-orbit orbit-two" /><span className="lab-node lab-node-a" /><span className="lab-node lab-node-b" /><span className="lab-node lab-node-c" /><strong>TECH → IP → MARKET</strong><small>unknowns remain visible</small></div>;
    case 'chambers':
      return <div className="artifact artifact-chambers" aria-hidden="true"><div className="chambers-seal">ก</div><div className="chambers-rule" /><strong>สิทธิ / หน้าที่ / ผู้รับผิดชอบ</strong><em>RIGHT / DUTY / OWNER</em><small>CAPABILITY FOLIO / FUTURE</small></div>;
    case 'capitalledger':
      return <div className="artifact artifact-capitalledger" aria-hidden="true"><div className="ledger-head"><strong>CAPITAL LEDGER</strong><span>THESIS</span></div>{labels.slice(0, 3).map((label, index) => <div className="ledger-row" key={label}><span>0{index + 1}</span><strong>{label}</strong><i /></div>)}<small>risk / governance / operations</small></div>;
    case 'clinical':
      return <div className="artifact artifact-clinical" aria-hidden="true"><div className="clinical-pulse"><i /><i /><i /><i /><i /></div><strong>SAFETY FIRST / EVIDENCE NEXT</strong><small>qualified review boundary</small></div>;
    case 'architectural':
      return <div className="artifact artifact-architectural" aria-hidden="true"><div className="plan-room room-one">DATA</div><div className="plan-room room-two">ASSET</div><div className="plan-room room-three">OPS</div><div className="plan-door" /><strong>PROPERTY OPERATING PLAN</strong></div>;
    case 'solarfield':
      return <div className="artifact artifact-solarfield" aria-hidden="true"><div className="solar-sun" /><span className="solar-orbit solar-orbit-one" /><span className="solar-orbit solar-orbit-two" /><strong>PROJECT / PERMIT / GRID</strong><small>OPERATING RISK VISIBLE</small></div>;
    case 'missionbrief':
      return <div className="artifact artifact-missionbrief" aria-hidden="true"><div className="mission-stamp">MISSION<br />ASSURANCE</div><div className="mission-grid"><i /><i /><i /><i /><i /><i /></div><strong>AUTHORIZATION BOUNDARY</strong></div>;
    case 'riskmatrix':
      return <div className="artifact artifact-riskmatrix" aria-hidden="true"><div className="risk-cells">{Array.from({ length: 9 }, (_, index) => <i key={index} />)}</div><strong>EXPOSURE / CAPITAL / TRANSFER</strong><small>DATA BEFORE STRUCTURE</small></div>;
    default:
      return null;
  }
}

// Home page as a board paper: a left agenda (table of contents) beside numbered agenda items,
// the scope as resolutions and a minutes-style sign-off at the foot.
export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;
  const paperNo = String(site.number).padStart(2, '0');
  const agenda = [
    { href: '#paper-problem', label: 'โจทย์ของคุณ' },
    { href: '#offer', label: site.offer },
    { href: '#paper-resolutions', label: 'เรื่องที่ครอบคลุม' },
    { href: '#flow', label: 'เริ่มอย่างไร' },
    { href: '#readiness', label: 'ตอนนี้เปิดรับงานหรือยัง' },
  ];

  return (
    <div className={`site-shell archetype-${site.design.archetype} paper-shell`} data-site={site.slug}>
      <header className="site-header paper-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">{paperNo}</span>
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
      </header>

      <main id="main-content" className="paper-main">
        <div id="top" className="paper-title">
          <p className="paper-mark" lang="en"><span>BOARD PAPER {paperNo}</span><span>REV 01</span></p>
          <h1><PromiseText /></h1>
          <p className="paper-thesis"><LangText text={site.design.thesis} /></p>
          <dl className="paper-particulars">
            <div><dt>สำหรับใคร</dt><dd><LangText text={site.buyer} /></dd></div>
            <div><dt>เริ่มจาก</dt><dd><LangText text={site.offer} /></dd></div>
            <div><dt>สถานะ</dt><dd>{readiness.label}</dd></div>
          </dl>
          <div className="hero-actions">
            <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
            {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
          </div>
          {/* No portfolio link here: agenda item 5 holds the page's one link to it (pSEO plan). */}
          {locked ? <p className="locked-note"><LangText text={site.fit} /></p> : null}
          <Link className="pseo-home-link" href={servicePath}>ดูรายละเอียดบริการ <span aria-hidden="true">↗</span></Link>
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
              <h2 id="paper-problem">โจทย์ของคุณ</h2>
              <p className="paper-lede"><LangText text={site.problem} /></p>
            </div>
          </section>

          <section id="offer" className="paper-item" aria-labelledby="paper-offer">
            <span className="paper-no" aria-hidden="true">2</span>
            <div>
              <h2 id="paper-offer"><LangText text={site.offer} /></h2>
              <p className="paper-body"><LangText text={site.offerDetail} /></p>
              <figure className="paper-exhibit">
                <span className="paper-exhibit-tag" lang="en">EXHIBIT A</span>
                <Artifact />
                <figcaption className="artifact-caption"><LangText text={site.design.artifactCaption} /></figcaption>
              </figure>
              <dl className="paper-notes">
                <div><dt>สิ่งที่จะได้</dt><dd><LangText text={pseoService.deliverables.join(' · ')} /></dd></div>
                <div><dt>ตอนนี้</dt><dd><LangText text={site.fit} /></dd></div>
              </dl>
            </div>
          </section>

          <section className="paper-item" aria-labelledby="paper-resolutions">
            <span className="paper-no" aria-hidden="true">3</span>
            <div>
              <h2 id="paper-resolutions">เรื่องที่ครอบคลุม</h2>
              <ol className="paper-resolutions">
                {site.scopeLabels.map((item, index) => <li key={item}><span lang="en">RESOLUTION 3.{index + 1}</span><strong><LangText text={item} /></strong></li>)}
              </ol>
            </div>
          </section>

          <section id="flow" className="paper-item flow-section" aria-labelledby="flow-title">
            <span className="paper-no" aria-hidden="true">4</span>
            <div>
              <h2 id="flow-title">เริ่มอย่างไร</h2>
              <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
            </div>
          </section>

          <section id="readiness" className="paper-item paper-readiness" aria-labelledby="paper-readiness">
            <span className="paper-no" aria-hidden="true">5</span>
            <div>
              <h2 id="paper-readiness">ตอนนี้เปิดรับงานหรือยัง</h2>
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
        <span>{site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks />
      </footer>
    </div>
  );
}
