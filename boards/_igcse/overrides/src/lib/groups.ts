// Topic groups for an IGCSE subject: one per top-level section of the specification or syllabus.
import { allTopics } from './data';
import { IG } from './subject';
export type Group = { key: string; sec: string; n: number; heading: string; where: string; as: boolean; motif: string };
const MOTIFS = ['stats', 'orbital', 'trig', 'mech', 'circuit', 'curve', 'field', 'spectrum', 'energy', 'flask'];
const secOf = (t: { code: string }) => t.code.split(',')[0].trim().split('.')[0];
const seen = new Map<string, Group>();
allTopics.forEach((t: any) => {
  if (seen.has(t.group)) return;
  const sec = secOf(t); const n = seen.size + 1;
  seen.set(t.group, { key: t.group, sec, n: ((n - 1) % 9) + 1, heading: `${sec} ${t.group}`, where: '', as: true, motif: MOTIFS[(n - 1) % MOTIFS.length] });
});
export const GROUPS: Group[] = [...seen.values()];
export const groupOf = (key: string): Group => GROUPS.find((g) => g.key === key) || GROUPS[0];
export const badgeText = (key: string) => groupOf(key).sec;
export const badgeClass = (key: string) => `badge badge-${groupOf(key).n}`;
export const onlyTopic = (t: { asStatements?: string[] }) => !(t.asStatements || []).length;
export function whereExamined(t: { asStatements?: string[]; statements: string[] }): string {
  const shared = (t.asStatements || []).length;
  if (!shared) return IG.whereOnly;
  return shared < t.statements.length ? `${IG.whereShared} ${IG.whereMixed}` : IG.whereShared;
}
export const motifFor = (t: { slug: string; group: string }) => groupOf(t.group).motif;
