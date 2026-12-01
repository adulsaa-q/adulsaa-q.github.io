export type Note = {
  slug: string;
  title: string;
  titleTh: string;
  description: string;
  publishedAt: string;
  sourceLabel: "LinkedIn";
  sourceUrl: string;
  englishLead: string;
  bodyTh: string[];
};

/**
 * Only notes confirmed as already published on LinkedIn.
 * Drafts and unconfirmed posts stay out of this list until Q approves them.
 */
export const notes: Note[] = [
  {
    slug: "etl-refactor-parity",
    title: "Refactor the pipeline, keep every row the same",
    titleTh: "แก้โค้ดทั้งระบบ แต่คนใช้ข้อมูลต้องไม่รู้สึกว่ามีอะไรเปลี่ยน",
    description:
      "A published note on proving an Apache Airflow ETL refactor by comparing every table, row count, and column value against the previous run.",
    publishedAt: "2026-11-17",
    sourceLabel: "LinkedIn",
    sourceUrl: "https://www.linkedin.com/in/adulsaa",
    englishLead:
      "The hard part of an ETL refactor is not tidier code. It is being able to show that the result is still the same in every row.",
    bodyTh: [
      "ช่วงนี้ได้ refactor โค้ด ETL ที่รันบน Apache Airflow ส่วนที่ยากจริงๆ ไม่ใช่การเขียนโค้ดให้อ่านง่ายขึ้น แต่คือจะมั่นใจได้ยังไงว่าผลลัพธ์ยังเหมือนเดิมทุกแถว",
      "วิธีที่ใช้ไม่ซับซ้อนครับ",
      "1. ก่อนแตะโค้ด เก็บผลลัพธ์ของเวอร์ชันเดิมไว้ทุกตาราง",
      "2. แก้เสร็จ รันเวอร์ชันใหม่กับข้อมูลชุดเดียวกัน",
      "3. เทียบทีละตาราง ทั้งจำนวนแถวและค่าในทุกคอลัมน์",
      "4. ถ้าไม่ตรง หยุดหาสาเหตุ ไม่ปล่อยผ่านเพราะคิดว่า “น่าจะใกล้เคียง”",
      "อีกส่วนคือเทสต์อัตโนมัติที่เขียนไว้คู่กัน แก้ตรงไหน เทสต์จะบอกทันทีว่ามีอะไรพังที่อื่นไหม ไม่ต้องรอให้คนใช้มาเจอเอง",
      "สิ่งที่ได้จริงๆ ไม่ใช่โค้ดที่สั้นลง แต่คือความกล้าที่จะแก้ เพราะมีอะไรคอยจับให้",
    ],
  },
];

export function findNote(slug: string): Note | undefined {
  return notes.find((note) => note.slug === slug);
}
