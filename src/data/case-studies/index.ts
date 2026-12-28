import type { CaseStudy, CaseStudyDiagram } from './types';
import aiNewsAutomation from './ai-news-automation';
import attendSight from './attend-sight';
import buddy from './buddy';
import campusConnect from './campus-connect';
import clara from './clara';
import cursorviacam from './cursorviacam';
import edgeDrop from './edge-drop';
import presenta from './presenta';
import raresites from './raresites';
import readmeArchitectAi from './readme-architect-ai';
import subGen from './sub-gen';
import videoToShorts from './video-to-shorts';
import voiceTutor from './voice-tutor';
import wicky from './wicky';

export * from './types';

/** Case studies by project slug (see projectSlug in src/seo/meta.ts) */
export const caseStudies: Record<string, CaseStudy> = {
  'edge-drop': edgeDrop,
  raresites,
  wicky,
  clara,
  'campus-connect-ai': campusConnect,
  'voice-tutor': voiceTutor,
  'readme-architect-ai': readmeArchitectAi,
  cursorviacam,
  buddy,
  'attend-sight': attendSight,
  presenta,
  'ai-news-automation': aiNewsAutomation,
  'video-to-shorts': videoToShorts,
  'sub-gen': subGen,
};

export const findCaseStudy = (slug: string): CaseStudy | null => caseStudies[slug] ?? null;

/** A diagram's content as plain lines, for crawlers that do not run JavaScript */
export function diagramLines(diagram: CaseStudyDiagram): string[] {
  const item = (title: string, text?: string) => (text ? `${title}: ${text}` : title);
  switch (diagram.type) {
    case 'timeline':
      return diagram.steps.map((step, i) => `${i + 1}. ${item(step.title, step.text)}`);
    case 'grid':
      return diagram.items.map((card) => item(card.title, card.text));
    case 'loop':
      return [
        ...diagram.steps.map((step, i) => `${i + 1}. ${item(step.title, step.text)}`),
        ...(diagram.branches ?? []).map((branch) => item(branch.title, branch.text)),
      ];
    case 'flow':
      return diagram.rows.flatMap((row) => ('fan' in row ? row.fan : [row]).map((box) => item(box.title, box.sub)));
    case 'layers':
      return diagram.layers.flatMap((layer) => layer.parts.map((part) => `${layer.label}, ${item(part.title, part.text)}`));
  }
}
