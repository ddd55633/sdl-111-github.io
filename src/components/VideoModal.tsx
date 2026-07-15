import { useEffect, useRef, useState } from 'react';
import { Expand, Volume2, VolumeX, X } from 'lucide-react';
import type { PortfolioItem } from '@/data/portfolio';

interface VideoModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export default function VideoModal({ item, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setMuted(videoRef.current.muted);
  };

  const requestFullscreen = () => videoRef.current?.requestFullscreen?.();

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4 backdrop-blur-lg" role="dialog" aria-modal="true" aria-label={item.title} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="w-full max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <h2 className="font-semibold text-white">{item.title}</h2>
            <p className="mt-1 text-xs text-zinc-500">{item.year} · {item.tags.join(' / ')}</p>
          </div>
          <button onClick={onClose} className="rounded-full border border-white/10 p-2 text-zinc-400 transition hover:border-gold hover:text-gold" aria-label="关闭视频"><X size={20} /></button>
        </div>
        <div className="relative bg-black">
          {item.videoType === 'direct' ? (
            <video ref={videoRef} src={item.videoUrl} poster={item.thumbnail} controls autoPlay playsInline className="aspect-video w-full object-contain">
              你的浏览器不支持 HTML5 视频播放。
            </video>
          ) : (
            <div className="grid aspect-video place-items-center text-zinc-400">当前作品需使用对应平台播放器。</div>
          )}
          {item.videoType === 'direct' && (
            <div className="absolute right-4 top-4 flex gap-2">
              <button onClick={toggleMute} className="rounded-full bg-black/65 p-2.5 text-white backdrop-blur transition hover:bg-gold hover:text-black" aria-label={muted ? '取消静音' : '静音'}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
              <button onClick={requestFullscreen} className="rounded-full bg-black/65 p-2.5 text-white backdrop-blur transition hover:bg-gold hover:text-black" aria-label="全屏播放"><Expand size={18} /></button>
            </div>
          )}
        </div>
        <p className="px-5 py-4 text-sm leading-6 text-zinc-400">{item.description}</p>
      </div>
    </div>
  );
}
