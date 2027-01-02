import { displayOutlines, sansOutlines } from './letterOutlines';

type Point = { x: number; y: number; trace?: boolean };
type Scene = { el: HTMLElement; progress: number };
type Glyph = {
  el: HTMLElement;
  outline: string[];
  x: number;
  y: number;
};

const svgNS = 'http://www.w3.org/2000/svg';
const clamp = (value: number) => Math.max(0, Math.min(1, value));
const timing: Record<string, [number, number]> = {
  'hero:Marca': [0.075, 0.29],
  'hero:Edy': [0.18, 0.60],
  'statement:Edy': [0.03, 0.61],
  'statement:Layout': [0.13, 0.75],
  'title:Texto': [0.03, 0.59],
  'title:Layout': [0.15, 0.81],
  'case:Design': [0.08, 0.63],
  'end:Edy': [0.04, 0.77],
};

export function createLetterDrawing(home: HTMLElement) {
  const layer = home.querySelector<SVGSVGElement>('.lb-glyph-sketch')!;
  const context = document.createElement('canvas').getContext('2d');
  layer.replaceChildren();
  const jobs = Array.from(home.querySelectorAll<HTMLElement>('[data-letter-agent]'), (el) => {
    const scene = el.closest<HTMLElement>('[data-build]')!;
    const agent = el.dataset.letterAgent!;
    const group = document.createElementNS(svgNS, 'g');
    group.dataset.strokeAgent = agent;
    const paths = Array.from({ length: 4 }, () => document.createElementNS(svgNS, 'path'));
    paths.forEach((path) => group.appendChild(path));
    layer.appendChild(group);
    return {
      el, scene, agent, group, paths,
      interval: timing[scene.dataset.build + ':' + agent] ?? [0, 1],
      glyphs: [] as Glyph[],
      scale: 1,
      current: -1,
      lengths: [] as number[],
    };
  });

  function measure(camera: number) {
    if (!context) return;
    const range = document.createRange();
    for (const job of jobs) {
      const style = getComputedStyle(job.el);
      const outlines = style.fontFamily.includes('Preview Display') ? displayOutlines : sansOutlines;
      const size = parseFloat(style.fontSize);
      context.font = style.fontWeight + ' ' + style.fontSize + ' ' + style.fontFamily;
      job.scale = size / 1000;
      job.group.style.color = style.color;
      job.group.setAttribute('stroke-width', String(1.8 / job.scale));
      job.glyphs = Array.from(job.el.querySelectorAll<HTMLElement>('[data-letter]'), (el) => {
        const letter = el.textContent ?? '';
        const printed = style.textTransform === 'uppercase' ? letter.toUpperCase() : letter;
        range.selectNodeContents(el);
        const box = range.getBoundingClientRect();
        return {
          el,
          outline: outlines[printed] ?? [],
          x: box.left,
          y: box.top + camera + context.measureText(printed).fontBoundingBoxAscent,
        };
      });
      job.current = -1;
      job.el.setAttribute('data-letter-ready', '');
    }
  }

  function render(scenes: Scene[], heroProgress: number, camera: number) {
    const targets = new Map<string, Point>();
    for (const job of jobs) {
      if (!job.glyphs.length) continue;
      const [start, end] = job.interval;
      const p = job.scene.dataset.build === 'hero'
        ? heroProgress
        : scenes.find((scene) => scene.el === job.scene)?.progress ?? 0;
      const progress = clamp((p - start) / (end - start)) * job.glyphs.length;
      const index = Math.floor(progress);
      if (job.current !== index) {
        job.glyphs.forEach((glyph, i) => glyph.el.toggleAttribute('data-letter-drawn', i < index));
        job.lengths = job.paths.map((path, i) => {
          const d = job.glyphs[index]?.outline[i];
          if (!d) {
            path.removeAttribute('d');
            return 0;
          }
          path.setAttribute('d', d);
          const length = path.getTotalLength();
          path.style.strokeDasharray = length + ' ' + length;
          return length;
        });
        job.current = index;
      }
      const glyph = job.glyphs[index];
      const y = (glyph?.y ?? 0) - camera;
      const drawing = progress > 0 && !!glyph && y >= 12 && y <= innerHeight - 4;
      job.group.style.display = drawing ? '' : 'none';
      if (!drawing) continue;
      job.group.setAttribute('transform', `translate(${glyph.x} ${y}) scale(${job.scale} ${-job.scale})`);
      const distance = (progress - index) * job.lengths.reduce((sum, length) => sum + length, 0);
      let covered = 0;
      job.paths.forEach((path, i) => {
        const length = job.lengths[i];
        if (!length) return;
        const along = Math.max(0, Math.min(distance - covered, length));
        path.style.visibility = along > 0 ? '' : 'hidden';
        path.style.strokeDashoffset = String(length - along);
        if (distance >= covered && distance < covered + length) {
          const tip = path.getPointAtLength(along);
          targets.set(job.agent, { x: glyph.x + tip.x * job.scale, y: y - tip.y * job.scale, trace: true });
        }
        covered += length;
      });
    }
    return targets;
  }

  return { measure, render };
}
