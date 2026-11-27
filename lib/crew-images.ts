import type { StaticImageData } from 'next/image';
import tronImg from '@/src/assets/images/tron_dance_featured_1795807033385.jpg';
import ledImg from '@/src/assets/images/perf_led_dance_1795807032725.jpg';
import roboticImg from '@/src/assets/images/perf_robotic_dance_1795807033321.jpg';
import groupImg from '@/src/assets/images/perf_group_dance_1795807034958.jpg';
import crewImg from '@/src/assets/images/about_crew_stage_1795807035183.jpg';
import arenaImg from '@/src/assets/images/gallery_arena_finale_1795807034067.jpg';

export type CrewImageKey = 'tron' | 'led' | 'robotic' | 'group' | 'crew' | 'arena';

export const CREW_IMAGES: Record<
  CrewImageKey,
  { src: StaticImageData; alt: string }
> = {
  tron: {
    src: tronImg,
    alt: 'Skeleton Dance Crew performing synchronized Tron Dance in glowing neon blue, green, and red skeletal LED suits on a dark reflective stage',
  },
  led: {
    src: ledImg,
    alt: 'Futuristic LED Dance performers wearing programmable geometric cyan and gold illuminated suits under stage beams',
  },
  robotic: {
    src: roboticImg,
    alt: 'Synchronized robotic dance duo executing precision illusion choreography under electric blue and crimson spotlights',
  },
  group: {
    src: groupImg,
    alt: 'Skeleton Dance Crew performing high-impact synchronized group formation with golden and sapphire arena backlighting',
  },
  crew: {
    src: crewImg,
    alt: 'Skeleton Dance Crew ensemble standing in formation on a dark concert stage illuminated by gold and neon blue rim lights',
  },
  arena: {
    src: arenaImg,
    alt: 'Grand television finale arena stage with overhead gold beams, laser grids, and illuminated LED performers',
  },
};
