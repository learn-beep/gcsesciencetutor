// The exam dates as calendar files, linked from the exam-dates page: one for the separate science, one for Combined Science.
import exams from '../../data/exams.json';
import site from '../../data/site.json';
import { calendar } from '../../lib/ics';
import { S, SUBJ } from '../../lib/subject';
const E = exams as any;
const SETS: Record<string, { name: string; papers: any[] }> = {
  separate: { name: `AQA GCSE ${S} exams (${SUBJ.code})`, papers: E.sep || [] },
  combined: { name: `AQA Combined Science: Trilogy, ${S} papers`, papers: E.tri || [] },
};
export function getStaticPaths() { return Object.keys(SETS).filter((k) => SETS[k].papers.length).map((set) => ({ params: { set } })); }
export function GET({ params }: { params: { set: string } }) {
  const set = SETS[params.set], D = (site as any).domain;
  const body = calendar({ name: set.name, domain: D, label: 'AQA', source: E.source, papers: set.papers, url: `${D}/exam-dates/` });
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
}
