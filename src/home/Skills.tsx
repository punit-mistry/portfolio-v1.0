import { useCallback, useEffect, useRef, useState } from 'react';
import { Arrow } from '@/components/ui-bits';
import { ARTICLES } from '@/data/articles';
import { ROLES } from '@/data/experience';
import { PROJECTS } from '@/data/projects';
import { SKILL_GROUPS, skillById } from '@/data/skills';
import { AnimatedLink } from '@/lib/navigation';

/** Resolve a `work` id to something the visitor can open. */
function resolve(id: string) {
  const project = PROJECTS.find((p) => p.slug === id);
  if (project) return { to: `/projects/${id}`, name: project.name, kind: 'Project' };
  const role = ROLES.find((r) => r.id === id);
  if (role) return { to: '/#experience', name: role.company, kind: 'Work' };
  const article = ARTICLES.find((a) => a.id === id);
  return article ? { to: `/articles/${id}`, name: article.title, kind: 'Article' } : null;
}

export function Skills() {
  const [active, setActive] = useState('nextjs');
  const board = useRef<HTMLDivElement>(null);
  const wires = useRef<SVGSVGElement>(null);
  const skill = skillById(active)!;
  const work = skill.work.map(resolve).filter((w) => !!w);

  // Wires are measured from the real layout, so they survive any resize.
  const draw = useCallback(() => {
    const root = board.current;
    const svg = wires.current;
    if (!root || !svg) return;
    const base = root.getBoundingClientRect();
    const mid = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { l: r.left - base.left, r: r.right - base.left, y: r.top - base.top + r.height / 2, x: r.left - base.left + r.width / 2, b: r.bottom - base.top, t: r.top - base.top };
    };
    const from = root.querySelector('[aria-pressed="true"]');
    svg.replaceChildren();
    if (!from || innerWidth < 1024) return;
    const a = mid(from);
    const path = (d: string, cls: string) => {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', d);
      p.setAttribute('class', cls);
      p.setAttribute('pathLength', '1');
      svg.append(p);
    };
    root.querySelectorAll('[data-related]').forEach((el) => {
      const b = mid(el);
      const down = b.y > a.y + 4;
      const same = Math.abs(b.y - a.y) <= 4;
      if (same) path(`M${a.x} ${a.b}v7H${b.x}V${b.b}`, 'wire-rel');
      else path(down ? `M${a.x} ${a.b}V${b.t - 7}H${b.x}V${b.t}` : `M${a.x} ${a.t}V${b.b + 7}H${b.x}V${b.b}`, 'wire-rel');
    });
    const panel = root.querySelector('.skill-panel');
    if (panel) {
      const p = mid(panel);
      const lane = p.l - 28;
      const y = Math.min(Math.max(a.y, p.t + 24), p.b - 24);
      path(`M${a.r} ${a.y}H${lane}V${y}H${p.l}`, 'wire-main');
    }
  }, []);

  useEffect(() => {
    draw();
    const ro = new ResizeObserver(draw);
    if (board.current) ro.observe(board.current);
    return () => ro.disconnect();
  }, [active, draw]);

  return (
    <section id="skills" className="skills wrap" data-c="Skills" aria-labelledby="skills-title">
      <header className="skills-head">
        <h2 id="skills-title" className="h-mid">Tools, and where <em>I used them</em></h2>
        <p>Pick a tool to see how I use it, what it connects to and the work behind it.</p>
      </header>
      <div ref={board} className="skill-board">
        <svg ref={wires} className="wires" aria-hidden="true" key={active} />
        <div className="skill-groups">
          {SKILL_GROUPS.map((g) => (
            <div key={g.name} className="skill-group" role="group" aria-label={g.name}>
              <h3>{g.name}</h3>
              <ul>
                {g.skills.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button" aria-pressed={s.id === active} aria-controls="skill-panel"
                      data-related={s.id !== active && skill.related.includes(s.id) ? '' : undefined} onClick={() => setActive(s.id)}
                    >{s.name}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="skill-side">
          <div className="skill-panel" id="skill-panel" aria-live="polite">
            <h3>{skill.name}</h3>
            <p>{skill.use}</p>
            <h4>Connects to</h4>
            <ul className="skill-rel">
              {skill.related.map((id) => <li key={id}><button type="button" onClick={() => setActive(id)}>{skillById(id)?.name}</button></li>)}
            </ul>
            {work.length > 0 && (
              <>
                <h4>Seen in</h4>
                <ul className="skill-work">
                  {work.map((w) => <li key={w.name}><AnimatedLink to={w.to}><span>{w.name}</span><small>{w.kind}</small><Arrow /></AnimatedLink></li>)}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
