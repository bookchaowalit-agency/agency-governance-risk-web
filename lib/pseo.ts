export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "ai-governance-readiness-review",
  "name": "ตรวจความพร้อมด้านการกำกับดูแล",
  "title": "ตรวจความพร้อมด้าน AI Governance ทีละ use case",
  "description": "เลือกการใช้งาน AI ข้อมูลส่วนบุคคล หรือความปลอดภัยมาหนึ่งเรื่อง แล้วทำตารางว่าต้องควบคุมอะไรและเก็บหลักฐานอะไร",
  "intent": "ต้องการรู้ว่า AI หรือข้อมูลที่ใช้อยู่ต้องควบคุมอะไร ใครดูแล และมีหลักฐานอะไร",
  "buyer": "คณะกรรมการ ผู้บริหารสูงสุด ผู้บริหารความเสี่ยง และหัวหน้าฝ่ายกำกับกฎระเบียบ",
  "context": "เริ่มจาก use case เดียว และแยกการให้คำปรึกษาออกจากการรับรอง เพื่อให้บทบาทและความเป็นอิสระชัดเจน",
  "workflow": [
    "เลือก use case และคนที่มีอำนาจตัดสินใจ",
    "ทำรายการข้อมูล โมเดล ผู้ให้บริการ และนโยบายที่เกี่ยวข้อง",
    "ระบุว่าช่องว่างแต่ละข้อต้องควบคุมอย่างไร ใครดูแล เก็บหลักฐานอะไร และทบทวนบ่อยแค่ไหน",
    "ส่งแผนความพร้อมให้ผู้บริหารตัดสินใจว่าจะแก้อะไร"
  ],
  "deliverables": [
    "ขอบเขต use case และตารางผู้รับผิดชอบ",
    "ทะเบียนการควบคุมและหลักฐาน",
    "รายการช่องว่างและแผนแก้ไข",
    "รอบทบทวนและแบบบันทึกการตัดสินใจ"
  ],
  "evidence": [
    "ไม่ใช่คำปรึกษาทางกฎหมาย ความเห็นรับรอง หรือการอนุมัติจากหน่วยงานกำกับ",
    "ไม่ใส่ข้อมูลส่วนบุคคลหรือบันทึกการใช้ AI ที่เป็นความลับในเนื้อหาสาธารณะ",
    "ข้อกำหนดจริงต้องตรวจตามกฎหมายของแต่ละประเทศ โดยผู้เชี่ยวชาญที่รับผิดชอบ"
  ],
  "readiness": "ก่อนเปิดรับงาน ต้องมีผู้นำด้านการกำกับ เจ้าของ use case ผู้ตรวจด้านข้อมูลส่วนบุคคลและความปลอดภัย และกติกาการเก็บรักษาข้อมูล",
  "agencySlug": "governance-risk",
  "agencyName": "Governance & Risk",
  "agencyThaiName": "กำกับดูแลและความเสี่ยง",
  "agencyStatus": "target",
  "agencyStage": "P1"
};
