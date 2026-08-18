import { VideoOff, Camera } from 'lucide-react';

interface VideoPanelProps {
  availableVideos: { id: string; label: string; url: string; isAvailable: boolean }[];
  activeVideoTab: string | null;
  onSelectVideoTab: (id: string) => void;
  onFinalizarClick: () => void;
  onCaptureClick: () => void;
}

export function VideoPanel({
  availableVideos,
  activeVideoTab,
  onSelectVideoTab,
  onFinalizarClick,
  onCaptureClick
}: VideoPanelProps) {
  return (
    <div className="bg-surface-subtle border border-border rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden">
      <div className="p-3 flex flex-col h-full">
        {/* Video Tabs */}
        <div className="flex gap-1 bg-surface p-1 rounded-lg mb-3 flex-shrink-0">
          {availableVideos.map((video) => (
            <button
              key={video.id}
              onClick={() => video.isAvailable && onSelectVideoTab(video.id)}
              disabled={!video.isAvailable}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-1 text-center text-[11px] font-semibold rounded-md transition-colors ${
                !video.isAvailable
                  ? 'bg-red-500/10 text-red-400 border border-red-500/30 cursor-not-allowed'
                  : activeVideoTab === video.id
                    ? 'bg-surface-subtle text-text-primary shadow-sm cursor-default'
                    : 'text-text-secondary hover:bg-slate-200/50 cursor-pointer'
              }`}
              title={!video.isAvailable ? 'Video no disponible' : ''}
            >
              {!video.isAvailable && <VideoOff size={12} />}
              {video.label}
            </button>
          ))}
        </div>

        <div className="bg-surface flex-1 min-h-[160px] rounded-lg flex items-center justify-center text-text-secondary text-[13px] border border-border overflow-hidden">
          {activeVideoTab ? (
            <div className="w-full aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={availableVideos.find(v => v.id === activeVideoTab)?.url}
                title="Video Player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <VideoOff size={24} className="opacity-50" />
              <span>Ningún video disponible</span>
            </div>
          )}
        </div>

        <div className="mt-3 pt-3 border-t border-border flex justify-between flex-shrink-0">
          <button
            onClick={onCaptureClick}
            className="flex items-center gap-1.5 px-3 py-2 text-[13px] font-semibold text-text-secondary-strong border border-border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Camera size={16} />
            Capturar fotograma
          </button>
          <button
            onClick={onFinalizarClick}
            className="px-4 py-2 text-[13px] bg-brand text-white font-semibold rounded-lg hover:opacity-90 transition-colors cursor-pointer"
          >
            Finalizar ticket
          </button>
        </div>
      </div>
    </div>
  );
}
