export type VideoType = 'direct' | 'youtube' | 'bilibili' | 'vimeo' | '123pan';
export type PortfolioCategory = 'commercial' | 'film' | 'music' | 'documentary';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  videoUrl: string;
  videoType: VideoType;
  thumbnail: string;
  thumbnailFit?: 'cover' | 'contain';
  tags: string[];
  year: string;
}

export const categoryLabels: Record<PortfolioCategory, string> = {
  commercial: '商业广告',
  film: '影视短片',
  music: 'AI漫剧',
  documentary: '纪录片',
};

// 视频文件托管于腾讯云 COS，网页通过直链播放，不占用 GitHub 仓库存储。
export const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'AI漫剧 · 6月26日作品',
    category: 'music',
    description: 'AI漫剧剪辑作品，以镜头节奏、角色表演与声音设计推动剧情发展。',
    videoUrl: 'https://sdl-111-1454071465.cos.ap-guangzhou.myqcloud.com/6%E6%9C%8826%E6%97%A5.mp4',
    videoType: 'direct',
    thumbnail: `${import.meta.env.BASE_URL}images/ai-manga-june-26-cover.png`,
    tags: ['AI漫剧', '剧情剪辑', '声音设计'],
    year: '2026',
  },
  {
    id: '2',
    title: 'AI漫剧 · 6月29日作品',
    category: 'music',
    description: 'AI漫剧叙事作品，通过分镜衔接与情绪递进塑造人物关系和戏剧张力。',
    videoUrl: 'https://sdl-111-1454071465.cos.ap-guangzhou.myqcloud.com/6%E6%9C%8829%E6%97%A5.mp4',
    videoType: 'direct',
    thumbnail: `${import.meta.env.BASE_URL}images/ai-manga-june-29-cover.jpg`,
    tags: ['AI漫剧', '分镜节奏', '情绪叙事'],
    year: '2026',
  },
  {
    id: '3',
    title: 'AI漫剧 · 7月6日作品',
    category: 'music',
    description: 'AI漫剧长篇剪辑作品，注重剧情结构、画面连续性与高潮段落的节奏控制。',
    videoUrl: 'https://sdl-111-1454071465.cos.ap-guangzhou.myqcloud.com/7%E6%9C%886%E6%97%A5.mp4',
    videoType: 'direct',
    thumbnail: `${import.meta.env.BASE_URL}images/ai-manga-july-06-cover.jpg`,
    tags: ['AI漫剧', '长篇叙事', '视觉包装'],
    year: '2026',
  },
  {
    id: '4',
    title: 'AI漫剧 · 7月8日作品',
    category: 'music',
    description: 'AI漫剧剪辑作品，结合角色特写、动作衔接与音效设计强化剧情冲突。',
    videoUrl: 'https://sdl-111-1454071465.cos.ap-guangzhou.myqcloud.com/7%E6%9C%888%E6%97%A5.mp4',
    videoType: 'direct',
    thumbnail: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=85',
    tags: ['AI漫剧', '动作衔接', '音效设计'],
    year: '2026',
  },
];

export const siteConfig = {
  name: '师栋梁',
  brand: 'Sdl',
  description: '专业剪辑师，专注叙事节奏、情绪表达与商业影像后期。',
  email: '2265808984@qq.com',
  phone: '13839955371',
  location: '河南省开封市尉氏县',
};
