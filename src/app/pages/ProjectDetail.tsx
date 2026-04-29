import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Code, ExternalLink, Layers3, Minus, Plus, RotateCcw, Sparkles, Wrench } from "lucide-react";

import { projectStatusMeta, projects } from "../data/portfolio";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
  } | null>(null);

  const project = projects.find((entry) => entry.id === id);
  const galleryImages = Array.from(
    new Set(project?.gallery.filter((image) => image !== project.image) ?? []),
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const openImage = (image: string) => {
    setSelectedImage(image);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const closeImage = (open: boolean) => {
    if (!open) {
      setSelectedImage(null);
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setIsDragging(false);
      dragState.current = null;
    }
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const zoomBy = (delta: number) => {
    setZoom((current) => {
      const next = Math.min(3, Math.max(1, Number((current + delta).toFixed(2))));
      return next;
    });
  };

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1 || !selectedImage) {
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
    };
    setIsDragging(true);
  };

  const moveDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current || dragState.current.pointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - dragState.current.startX;
    const deltaY = event.clientY - dragState.current.startY;

    setPan({
      x: dragState.current.startPanX + deltaX,
      y: dragState.current.startPanY + deltaY,
    });
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragState.current?.pointerId === event.pointerId) {
      dragState.current = null;
      setIsDragging(false);
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-white mb-4">Project not found</h2>
          <button
            onClick={() => navigate("/", { state: { scrollToProjects: true } })}
            className="px-6 py-3 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#7C3AED]"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0F]">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0B0F]/80 backdrop-blur-md border-b border-[#8B5CF6]/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate("/", { state: { scrollToProjects: true } })}
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Portfolio
          </button>
        </div>
      </nav>

      <div className="pt-24 pb-16 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              <div className="inline-flex rounded-full border border-[#8B5CF6]/20 bg-[#8B5CF6]/10 px-3 py-1 text-xs text-[#A78BFA]">
                {project.category}
              </div>
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${
                  projectStatusMeta[project.status].badgeClass
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${projectStatusMeta[project.status].dotClass}`} />
                {projectStatusMeta[project.status].label}
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{project.title}</h1>
            <p className="text-lg md:text-xl text-gray-300 mb-6">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-[#8B5CF6]/10 text-[#A78BFA] rounded-full border border-[#8B5CF6]/30"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mb-6">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#8B5CF6] text-white hover:bg-[#7C3AED] transition-colors"
                >
                  <Sparkles size={16} />
                  View Live Website
                </a>
              ) : null}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#8B5CF6]/30 bg-[#1a1a1f] text-[#A78BFA] hover:border-[#8B5CF6]/60 transition-colors"
                >
                  <ExternalLink size={16} />
                  View GitHub
                </a>
              ) : null}
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-[#1a1a1f] border border-[#8B5CF6]/20 rounded-xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                <h2 className="text-2xl font-semibold text-white">Project Preview</h2>
                <div
                  className={`flex items-center gap-2 px-3 py-1 rounded-full border w-fit ${
                    projectStatusMeta[project.status].badgeClass
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${projectStatusMeta[project.status].dotClass} ${
                      project.status === "under-development" ? "animate-pulse" : ""
                    }`}
                  />
                  <span className="text-sm">{projectStatusMeta[project.status].label}</span>
                </div>
              </div>

              <div className="bg-[#0B0B0F] border border-[#8B5CF6]/30 rounded-lg overflow-hidden">
                <div className="bg-[#1a1a1f] border-b border-[#8B5CF6]/20 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <div className="flex-1 mx-2 md:mx-4 px-3 md:px-4 py-1 bg-[#0B0B0F] border border-[#8B5CF6]/20 rounded text-xs text-gray-400 flex items-center gap-2 overflow-hidden">
                    <Sparkles size={12} className="flex-shrink-0" />
                    <span className="truncate">{project.title}</span>
                  </div>
                </div>

                <div className="aspect-video bg-gradient-to-br from-[#8B5CF6]/5 to-[#A78BFA]/5 flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#1a1a1f] border border-[#8B5CF6]/20 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#8B5CF6]/10 rounded-lg">
                    <Layers3 className="text-[#8B5CF6]" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Overview</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{project.overview}</p>
              </div>

              <div className="bg-[#1a1a1f] border border-[#8B5CF6]/20 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#8B5CF6]/10 rounded-lg">
                    <Code className="text-[#8B5CF6]" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Stack</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full bg-[#0B0B0F] border border-[#8B5CF6]/20 text-gray-300 text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-[#1a1a1f] border border-[#8B5CF6]/20 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#8B5CF6]/10 rounded-lg">
                    <Wrench className="text-[#8B5CF6]" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Tools</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full bg-[#0B0B0F] border border-[#8B5CF6]/20 text-gray-300 text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-[#1a1a1f] border border-[#8B5CF6]/20 rounded-xl p-6 md:p-8">
              <h2 className="text-2xl font-semibold text-white mb-4">What stands out</h2>
              <ul className="space-y-3">
                {project.highlights.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="mt-1 w-2 h-2 rounded-full bg-[#8B5CF6] flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#1a1a1f] border border-[#8B5CF6]/20 rounded-xl p-6 md:p-8">
              <h2 className="text-2xl font-semibold text-white mb-6">Gallery</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {galleryImages.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => openImage(img)}
                    className="relative block aspect-video w-full rounded-lg overflow-hidden border border-[#8B5CF6]/20 hover:border-[#8B5CF6]/50 transition-all cursor-pointer group"
                    aria-label={`Open ${project.title} gallery image ${idx + 1}`}
                  >
                    <img
                      src={img}
                      alt={`${project.title} gallery ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-end justify-start p-3">
                      <span className="rounded-full bg-black/60 px-3 py-1 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        View full image
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#1a1a1f] border border-[#8B5CF6]/20 rounded-xl p-6 md:p-8">
              <h2 className="text-2xl font-semibold text-white mb-4">Portfolio note</h2>
              <p className="text-gray-300 leading-relaxed">
                This project captures a slice of my work in{" "}
                <span className="text-white">{project.category.toLowerCase()}</span>
                , especially {project.highlights[0].toLowerCase()} and{" "}
                {project.highlights[1].toLowerCase()}.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={selectedImage !== null} onOpenChange={closeImage}>
        <DialogContent className="max-w-6xl border-[#8B5CF6]/20 bg-[#0B0B0F] p-4 text-white sm:max-w-[95vw]">
          <DialogHeader className="text-left">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <DialogTitle>Gallery image</DialogTitle>
                <DialogDescription className="text-gray-400">
                  Use the zoom controls or mouse wheel to inspect the image. Click outside to return
                  to the project details.
                </DialogDescription>
              </div>

              <div className="flex items-center gap-2 self-start">
                <button
                  type="button"
                  onClick={() => zoomBy(-0.25)}
                  disabled={zoom <= 1}
                  className="inline-flex items-center gap-2 rounded-md border border-[#8B5CF6]/20 bg-[#1a1a1f] px-3 py-2 text-sm text-white transition-colors hover:border-[#8B5CF6]/50 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Zoom out"
                >
                  <Minus size={16} />
                </button>
                <button
                  type="button"
                  onClick={resetView}
                  className="inline-flex items-center gap-2 rounded-md border border-[#8B5CF6]/20 bg-[#1a1a1f] px-3 py-2 text-sm text-white transition-colors hover:border-[#8B5CF6]/50"
                  aria-label="Reset zoom"
                >
                  <RotateCcw size={16} />
                  <span>{Math.round(zoom * 100)}%</span>
                </button>
                <button
                  type="button"
                  onClick={() => zoomBy(0.25)}
                  className="inline-flex items-center gap-2 rounded-md border border-[#8B5CF6]/20 bg-[#1a1a1f] px-3 py-2 text-sm text-white transition-colors hover:border-[#8B5CF6]/50"
                  aria-label="Zoom in"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </DialogHeader>

          <div
            className="mt-4 max-h-[80vh] overflow-auto rounded-lg border border-[#8B5CF6]/20 bg-black"
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onWheel={(event) => {
              event.preventDefault();
              zoomBy(event.deltaY < 0 ? 0.15 : -0.15);
            }}
            style={{ touchAction: "none" }}
          >
            {selectedImage ? (
              <img
                src={selectedImage}
                alt={`${project.title} full-size gallery preview`}
                draggable={false}
                onDragStart={(event) => event.preventDefault()}
                className={`mx-auto block max-h-[80vh] w-full max-w-none object-contain transition-transform duration-150 ${
                  zoom > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"
                } select-none`}
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  transformOrigin: "top center",
                }}
              />
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
