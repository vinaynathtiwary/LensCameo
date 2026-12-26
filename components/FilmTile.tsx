import { Play } from 'lucide-react';
import type { PortfolioProject } from '@/data/portfolio';

export default function FilmTile({project, open}: {
  project: PortfolioProject;
  open: () => void;
}) {
  return (
    <button className="thumbnail" onClick={open}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={project.videoPoster.replace('.webp','-small.webp')} loading="lazy" alt={project.coverAlt} />
      <span><Play size={18} /> {project.title} {project.duration}</span>
    </button>
  );
}
