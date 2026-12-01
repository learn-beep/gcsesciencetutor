// IGCSE sections (Pearson Edexcel International GCSE, Cambridge IGCSE): the same names the AQA pages import, driven by site.json's `ig` block.
import site from '../data/site.json';

export type Sub = 'biology' | 'chemistry' | 'physics';
export const IG: any = (site as any).ig;
export const SUBJECTS: { sub: Sub; name: string; code: string; letter: string; p1: string; p2: string; motif: string }[] = [
  { sub: 'biology', name: 'Biology', code: '', letter: 'B', p1: '', p2: '', motif: 'neuron' },
  { sub: 'chemistry', name: 'Chemistry', code: '', letter: 'C', p1: '', p2: '', motif: 'flask' },
  { sub: 'physics', name: 'Physics', code: '', letter: 'P', p1: '', p2: '', motif: 'circuit' },
];
export const SUB = (site as any).sub as Sub;
export const IS_HOME = false;
export const SUBJ = { ...(SUBJECTS.find((x) => x.sub === SUB) || SUBJECTS[0]), code: IG.code };
export const S = SUBJ.name;
export const s = S.toLowerCase();
export const SEP = IG.code;
export const QUAL = `${IG.qualShort} ${S}`;
export const AQA_SEP = IG.resources;            // the board's own page for the papers (name kept so shared components work)
export const AQA_TRI = IG.resources;
export const SECTION = `/${IG.section}/`;
export const paperOf = (_code: string) => 1;
export const PRACTICALS: Record<Sub, any[]> = { biology: [], chemistry: [], physics: [] };
export const EQUATIONS: any[] = [];
export const isWithdrawn = (_slug: string) => false;
export const kindOf = (k: string) => (IG.papers || []).find((p: any) => p.k === k);
export const shortSeries = (x: string) => x.replace('January ', 'Jan ').replace('March ', 'Mar ').replace('June ', 'Jun ').replace('November ', 'Nov ');
