// Os marcadores seguem os elementos em edição. Cada agente tem um único cursor.
export const team = ['Marca', 'Cor', 'Edy', 'Design', 'UI', 'Texto', 'Layout', 'Imagem', 'Revisão'];
export const departureDuration = 2250;

const intervals: Record<string, [number, number]> = {
  Cor: [0.18, 0.78],
  Design: [0, 0.8],
  UI: [0.29, 0.95],
  Texto: [0.355, 0.79],
};

// As faixas se sobrepõem para que mais de uma tarefa avance por cena.
const jobs: Record<string, [string, string, number, number][]> = {
  hero: [
    ['Layout', '.eg-hero-disciplines', 0.035, 0.27],
    ['Imagem', '.eg-compare-plate', 0.24, 0.47],
  ],
  statement: [
    ['Marca', '.eg-statement .eg-eyebrow', 0, 0.43],
    ['UI', '.eg-statement .eg-link', 0.4, 0.98],
  ],
  title: [['UI', '.eg-work-heading .eg-link', 0.16, 0.86]],
  card: [
    ['Imagem', '.eg-project-media', 0.08, 0.65],
    ['Revisão', '.eg-project-stack', 0.48, 0.94],
  ],
  case: [
    ['Marca', '.eg-war-copy .eg-eyebrow', 0, 0.34],
    ['Texto', '.eg-war-intro', 0.12, 0.69],
    ['Edy', '.eg-war-facts', 0.31, 0.81],
    ['UI', '.eg-war-actions', 0.52, 1],
  ],
  end: [
    ['Marca', '.next-chapter-meta', 0, 0.56],
    ['Texto', '.next-chapter-subtitle', 0.28, 0.91],
    ['Revisão', '.eg-home-footer-name', 0.42, 0.92],
    ['UI', '.eg-home-footer nav', 0.55, 1],
  ],
};
type Job = {
  el: HTMLElement;
  id: string;
  from: number;
  to: number;
  x: number;
  y: number;
  width: number;
};
type Scene = {
  el: HTMLElement;
  top: number;
  height: number;
  left: number;
  width: number;
  jobs: Job[];
  markers: HTMLElement[];
  progress: number;
};
type Position = { x: number; y: number; trace?: boolean };
const limit = (v: number, low: number, high: number) =>
  Math.max(low, Math.min(v, high));

export function createCrew(root: HTMLElement) {
  const overlay = root.querySelector<HTMLElement>('.lb-crew')!;
  const nodes = Array.from(
    root.querySelectorAll<HTMLElement>('.lb-crew .lb-pointer'),
  );
  let scenes: Scene[] = [];
  let positions: Position[] = [];
  let labels: { width: number; height: number }[] = [];
  let viewWidth = 0,
    viewHeight = 0,
    floor = 0;
  let last = 0;
  let departure: Position[] | null = null;
  let boarded = false;

  function measure(elements: HTMLElement[], camera: number) {
    viewWidth = window.innerWidth;
    viewHeight = window.innerHeight;
    floor = viewHeight - 12;
    labels = nodes.map((el) => {
      const tag = el.querySelector('b')!;
      return { width: tag.offsetWidth, height: tag.offsetHeight };
    });
    scenes = elements.map((el) => {
      const box = el.getBoundingClientRect();
      const tasks: Job[] = [];
      for (const [id, selector, from, to] of jobs[el.dataset.build!] ?? []) {
        const item = (el.dataset.build === 'card' ? el : root).querySelector<HTMLElement>(selector);
        if (!item) continue;
        const r = item.getBoundingClientRect();
        if (el.dataset.build !== 'hero') item.setAttribute('data-draft', '');
        tasks.push({
          el: item,
          id,
          from,
          to,
          x: r.left,
          y: r.top + camera + r.height * 0.56,
          width: r.width,
        });
      }
      return {
        el,
        top: box.top + camera,
        height: box.height,
        left: box.left,
        width: box.width,
        jobs: tasks,
        markers: Array.from(el.querySelectorAll<HTMLElement>('.lb-pointer')),
        progress: 0,
      };
    });
    positions = [];
    boarded = false;
    last = 0;
    return scenes;
  }

  function render(ms: number, camera: number, traces: Map<string, Position>) {
    const dt = Math.max(0, Math.min(100, ms - last));
    last = ms;
    const targets = new Map<string, Position>();
    const visible = scenes.filter(
      (s) => s.top - camera < viewHeight && s.top + s.height > camera,
    );
    // As leituras de geometria são agrupadas antes das alterações de estilo.
    for (const s of visible) {
      const p = s.progress;
      if (p >= 1) continue;
      for (const marker of s.markers) {
        const id =
          marker.dataset.agent === 'Dev' ? 'Texto' : marker.dataset.agent!;
        const type = s.el.dataset.build;
        if (type === 'hero') {
          // O nome usa a ponta do traço, sem recorrer às antigas guias da seleção.
          if (id === 'Marca' || id === 'Edy') continue;
          const [start, stop] = intervals[id];
          if (p < start || p > stop) continue;
        } else if (type === 'card') {
          if (p < 0.16 || p > 0.9) continue;
        } else if (p < 0.02 || p > 0.94) continue;
        const rect = marker.getBoundingClientRect();
        if (
          rect.top < 12 ||
          rect.top > floor - 8 ||
          rect.left < 6 ||
          rect.left > viewWidth - 6
        )
          continue;
        targets.set(id, { x: rect.left, y: rect.top });
      }
    }
    for (const scene of scenes) {
      if (!visible.includes(scene) && scene.top > camera) continue;
      for (const job of scene.jobs) {
        const fraction = limit(
          (scene.progress - job.from) / (job.to - job.from),
          0,
          1,
        );
        const y = job.y - camera;
        const x = job.x + job.width * fraction;
        const inset = (100 - fraction * 100).toFixed(2) + '%';
        if (job.el.hasAttribute('data-draft') && job.el.style.getPropertyValue('--trim') !== inset)
          job.el.style.setProperty('--trim', inset);
        if (fraction > 0 && fraction < 1 && y > 12 && y < floor - 8)
          targets.set(job.id, { x, y });
      }
    }
    const active =
      visible.find((s) => s.progress > 0.04 && s.progress < 0.98) ??
      visible.at(-1);
    const areaTop = active ? active.top - camera : 0;
    const areaBottom = active ? areaTop + active.height : floor;
    const narrow = viewWidth < 760;
    const gap = narrow ? 4 : 7;
    const placed: { x: number; y: number; w: number; h: number }[] = [];
    const clock = ms / 1000;
    nodes.forEach((node, i) => {
      const agent = team[i];
      const direct = traces.get(agent) ?? targets.get(agent);
      node.toggleAttribute('data-working', !!direct);
      const column = i % 3;
      const row = Math.floor(i / 3);
      const right = column === 2;
      const phase = clock * (0.91 + i * 0.054) + i * 2.2;
      const travel = (1 - Math.cos(phase)) * 0.5;
      const section = active?.el.dataset.build;
      const top = limit(areaTop, 0, floor * 0.31);
      const base = limit(areaBottom, floor * 0.68, floor);
      const ratio = 0.07 + 0.3 * travel;
      // Fora da tarefa principal, a equipe acompanha as margens e linhas da seção.
      let x = viewWidth * (column === 1 ? 0.5 + 0.08 * Math.sin(phase) : right ? 1 - ratio : ratio);
      let y =
        top +
        (base - top) * (0.12 + row * 0.34 + 0.075 * Math.sin(phase * 1.48));
      if (section === 'hero' && clock < 2.9) {
        y = (0.12 + row * 0.33 + 0.04 * Math.sin(phase)) * floor;
        if (i === 1) y = 0.16 * floor;
      }
      if (section === 'title' && active) {
        if (agent === 'Marca') {
          x = active.left + active.width * limit(active.progress * 1.45, 0, 1);
          y = areaTop + active.height * 0.32;
        }
        if (agent === 'Edy') {
          x = active.left + active.width * travel;
          y = areaBottom + 12;
        }
      }
      if (direct) {
        x = direct.x;
        y = direct.y;
      }
      const previous = positions[i];
      if (previous && !direct?.trace) {
        const distance = Math.hypot(x - previous.x, y - previous.y);
        const smooth = direct && distance < viewWidth * 0.12 ? 58 : 190;
        const step = 1 - Math.exp(-dt / smooth);
        x = previous.x + (x - previous.x) * step;
        y = previous.y + (y - previous.y) * step;
      }
      x = limit(x, 12, viewWidth - 12);
      y = limit(y, 12, floor - 8);
      positions[i] = { x, y };
      const { width: w, height: h } = labels[i];
      const flip =
        x + w + 24 > viewWidth ||
        (right && x > w + 24 && !(direct && agent === 'Texto'));
      const startX = limit(flip ? x - w - 13 : x + 13, 6, viewWidth - w - 6);
      let bx = startX,
        by = 0;
      const avoid = (lx: number, ly: number) =>
        placed.some(
          (b) =>
            lx < b.x + b.w + gap &&
            lx + w + gap > b.x &&
            ly < b.y + b.h + gap &&
            ly + h + gap > b.y,
        );
      const under = y + h + 20 < floor;
      const down = y + (narrow ? 13 : 18),
        up = y - h - 9;
      for (let offset = 0; offset < 2 * (placed.length + 2); offset++) {
        const anchor = (offset % 2 === 0) === under ? down : up;
        const ty = limit(
          anchor +
            (anchor === down ? 1 : -1) * Math.floor(offset / 2) * (h + gap),
          6,
          floor - h,
        );
        const tx = limit(flip ? x + 13 : x - w - 13, 6, viewWidth - w - 6);
        by = ty;
        if (!avoid(startX, ty)) break;
        if (!avoid(tx, ty)) {
          bx = tx;
          break;
        }
      }
      placed.push({ x: bx, y: by, w, h });
      node.classList.toggle('left', flip);
      node.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      const tag = node.lastElementChild as HTMLElement;
      tag.style.transform =
        'translate3d(' + (bx - x) + 'px,' + (by - y) + 'px,0)';
    });
  }
  function launch(ms: number) {
    departure ??= nodes.map((_, i) => positions[i] ?? { x: viewWidth / 2, y: viewHeight / 2 });
    const startingPositions = departure;
    const phase = ms >= 1080 ? 'launch' : 'dock';
    if (root.dataset.crewPhase !== phase) root.dataset.crewPhase = phase;
    if (!boarded) nodes.forEach((node, i) => {
      const t = limit((ms - i * 34) / 760, 0, 1);
      const eased = t * t * (3 - 2 * t);
      const spotX = viewWidth / 2 + (i % 3 - 1) * 21;
      const spotY = viewHeight / 2 + (Math.floor(i / 3) - 1) * 21;
      const from = startingPositions[i];
      const scale = 1 - 0.4 * eased;
      const x = from.x + (spotX - 6 - from.x) * eased;
      const y = from.y + (spotY - 7 - from.y) * eased;
      node.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + scale + ')';
      node.style.setProperty('--boarding', String(eased));
    });
    if (ms >= 1032) boarded = true;
    if (ms <= 1220) return;
    const t = limit((ms - 1220) / 1000, 0, 1);
    const travel = t * t * (2 - t);
    const x = Math.min(viewWidth * 0.22, 220) * travel;
    const y = -(viewHeight / 2 + 150) * travel;
    overlay.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) rotate(' + 12 * t + 'deg)';
    overlay.style.opacity = String(1 - limit((t - 0.8) / 0.2, 0, 1));
  }

  function resetDeparture() {
    departure = null;
    boarded = false;
    root.removeAttribute('data-crew-phase');
    overlay.style.removeProperty('transform');
    overlay.style.removeProperty('opacity');
    nodes.forEach(node => node.style.removeProperty('--boarding'));
  }

  return { measure, render, launch, resetDeparture };
}
