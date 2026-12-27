// The exam dates as a calendar file, linked from the exam-dates page.
import exams from '../../data/exams.json';
import site from '../../data/site.json';
import { calendar } from '../../lib/ics';
import { IG } from '../../lib/subject';
const E = exams as any;
export function getStaticPaths() { return [{ params: { set: 'exams' } }]; }
export function GET() {
  const D = (site as any).domain;
  const body = calendar({ name: `${IG.short} exams`, domain: D, label: IG.short, source: E.source, papers: E.papers || [], url: `${D}/exam-dates/` });
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
}
