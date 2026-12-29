import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, FileText } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { ImageWithSkeleton } from '../components/common/ImageWithSkeleton';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = useCMS();

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="py-20 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-white">Project not found</h1>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-xl bg-[#A3D245] px-5 py-2.5 text-sm font-bold text-black"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 pt-2">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1AA] hover:text-[#A3D245] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to All Projects
      </Link>

      {/* Hero Card */}
      <div className="rounded-[22px] border border-[#262626] bg-[#141414] overflow-hidden">
        <div className="relative h-64 sm:h-80 w-full bg-[#1E1E1E]">
          <ImageWithSkeleton
            src={project.cover_image}
            alt={project.title}
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#A3D245] text-black text-[11px] font-bold uppercase tracking-wider mb-2">
                {project.tag_label || project.project_type}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
                {project.title}
              </h1>
              <p className="text-sm text-[#A1A1AA] mt-1">{project.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E1E1E] border border-[#262626] px-4 py-2 text-xs font-semibold text-white hover:border-[#A3D245] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  Source Code
                </a>
              )}
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black hover:brightness-110 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
              {project.docs_url && (
                <a
                  href={project.docs_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E1E1E] border border-[#262626] px-4 py-2 text-xs font-semibold text-white hover:border-[#A3D245] transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Docs
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Metadata & Overview */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-[#1A1A1A] border border-[#262626] p-3.5">
              <p className="text-[11px] text-[#A1A1AA]">Language</p>
              <p className="text-sm font-bold text-white mt-0.5">{project.language}</p>
            </div>
            <div className="rounded-xl bg-[#1A1A1A] border border-[#262626] p-3.5">
              <p className="text-[11px] text-[#A1A1AA]">Category</p>
              <p className="text-sm font-bold text-white mt-0.5">{project.project_type}</p>
            </div>
            <div className="rounded-xl bg-[#1A1A1A] border border-[#262626] p-3.5">
              <p className="text-[11px] text-[#A1A1AA]">Organization</p>
              <p className="text-sm font-bold text-white mt-0.5">{project.organization}</p>
            </div>
            <div className="rounded-xl bg-[#1A1A1A] border border-[#262626] p-3.5">
              <p className="text-[11px] text-[#A1A1AA]">Metrics</p>
              <p className="text-sm font-bold text-[#A3D245] mt-0.5">
                {project.metric_left} · {project.metric_right}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-white">Overview</h2>
            <p className="text-sm text-[#A1A1AA] leading-relaxed whitespace-pre-line">
              {project.description}
            </p>
          </div>

          {project.tech_stack && project.tech_stack.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-sm font-bold text-white">Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {project.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-[#1E1E1E] border border-[#262626] text-xs font-medium text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.gallery_images && project.gallery_images.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-bold text-white">Gallery</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.gallery_images.map((img, i) => (
                  <div
                    key={i}
                    className="rounded-xl overflow-hidden border border-[#262626] h-52 bg-[#1A1A1A]"
                  >
                    <ImageWithSkeleton src={img} alt={`${project.title} ${i + 1}`} className="w-full h-full" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
