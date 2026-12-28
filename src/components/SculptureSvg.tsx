import type { Ref } from 'react';
import { computePose, REST } from '@/mark/pose';
import { edge, renderFaces } from '@/mark/svg-renderer';

/** The sculpture as SVG: server-rendered at rest, then painted by the caller. */
export function SculptureSvg({ id, groupRef }: { id: string; groupRef?: Ref<SVGGElement> }) {
  return (
    <svg className="sculpture" viewBox="-10 -7 20 14" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-a`} gradientUnits="userSpaceOnUse" x1="-7" y1="-6" x2="6" y2="6">
          <stop offset="0" stopColor="#eceef1" />
          <stop offset=".2" stopColor="#a3a7ad" />
          <stop offset=".36" stopColor="#5b5f66" />
          <stop offset=".47" stopColor="#d5d8dd" />
          <stop offset=".56" stopColor="#7b7f86" />
          <stop offset=".78" stopColor="#36393e" />
          <stop offset="1" stopColor="#8d9198" />
        </linearGradient>
        <linearGradient id={`${id}-b`} gradientUnits="userSpaceOnUse" x1="-7" y1="-5" x2="7" y2="6">
          <stop offset="0" stopColor="#7c8087" />
          <stop offset=".5" stopColor="#33363b" />
          <stop offset="1" stopColor="#1c1e21" />
        </linearGradient>
      </defs>
      <g ref={groupRef} data-metal={id} strokeWidth="0.02" strokeLinejoin="round">
        {renderFaces(computePose(REST), id).map((f, i) => <polygon key={i} points={f.points} fill={f.fill} stroke={edge(f.fill)} />)}
      </g>
    </svg>
  );
}
