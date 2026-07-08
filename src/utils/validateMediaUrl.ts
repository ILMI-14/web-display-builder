export const validateMediaUrl = (url: string): 'image' | 'video' | 'youtube' | null => {
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
  const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov', '.avi'];
  const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/;

  const urlLower = url.toLowerCase();

  if (youtubeRegex.test(url)) {
    return 'youtube';
  }

  if (imageExtensions.some(ext => urlLower.includes(ext))) {
    return 'image';
  }

  if (videoExtensions.some(ext => urlLower.includes(ext))) {
    return 'video';
  }

  return null;
};
