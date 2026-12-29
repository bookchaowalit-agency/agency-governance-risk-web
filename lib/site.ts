export const site = {
  "number": 4,
  "slug": "governance-risk",
  "name": "Governance & Risk",
  "thaiName": "กำกับดูแลและความเสี่ยง",
  "buyer": "คณะกรรมการ ผู้บริหารสูงสุด ผู้บริหารความเสี่ยง และหัวหน้าฝ่ายกำกับกฎระเบียบ",
  "promise": "รู้ว่ากฎแต่ละข้อใครดูแล และมีหลักฐานอะไรว่าทำแล้ว",
  "problem": "มีกฎและความเสี่ยงอยู่แล้ว แต่ยังไม่ชัดว่าต้องทำอะไร ใครรับผิดชอบ และจะตรวจซ้ำได้อย่างไร",
  "offer": "ตรวจความพร้อมด้านการกำกับดูแล",
  "offerDetail": "เลือกการใช้งาน AI ข้อมูลส่วนบุคคล หรือความปลอดภัยมาหนึ่งเรื่อง แล้วทำตารางว่าต้องควบคุมอะไรและเก็บหลักฐานอะไร",
  "fit": "เตรียมไว้สำหรับงานให้คำปรึกษา ซึ่งแยกจากงานรับรองที่ต้องมีความเป็นอิสระและคุณสมบัติเฉพาะ",
  "cta": "ดูว่าตรวจอะไรบ้าง",
  "scope": [
    "GRC",
    "Privacy",
    "AI governance",
    "Regulatory readiness"
  ],
  // Thai wording for the pages. `scope` above stays ASCII: the social card font has no Thai glyphs.
  "scopeLabels": [
    "การกำกับ ความเสี่ยง และการปฏิบัติตามกฎ (GRC)",
    "ข้อมูลส่วนบุคคล",
    "การกำกับการใช้ AI",
    "ความพร้อมต่อกฎระเบียบ"
  ],
  "asset": "ความรู้เรื่องกฎระเบียบ ขั้นตอนที่ตรวจสอบได้ และแบบเก็บหลักฐาน",
  "stage": "P1",
  "status": "target",
  "design": {
    "projectName": "solo-agency-governance-risk",
    "productionUrl": "https://solo-agency-governance-risk.vercel.app",
    "archetype": "boardpaper",
    "motif": "boardpaper",
    "world": "Board paper and control register",
    "material": "folio paper / rule line / amber mark",
    "thesis": "ได้ตารางที่คณะกรรมการอ่านเข้าใจ ว่าต้องทำอะไร ใครดูแล และดูหลักฐานที่ไหน",
    "artifactCaption": "โครงทะเบียนควบคุม สำหรับทบทวน ระบุผู้ดูแล และทำซ้ำได้",
    "colors": {
      "bg": "#f2edde",
      "ink": "#242a2d",
      "muted": "#60645e",
      "line": "#bcb8aa",
      "panel": "#e4ddcb",
      "accent": "#a96824",
      "inverse": "#293035",
      "inverseInk": "#faf7ed"
    }
  }
} as const;
