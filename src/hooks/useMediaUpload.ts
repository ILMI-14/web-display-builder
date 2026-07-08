import { useState } from 'react';

interface UploadResult {
  url: string;
  type: 'image' | 'video';
  size: number;
  name: string;
}

export const useMediaUpload = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadFile = async (file: File): Promise<UploadResult | null> => {
    setLoading(true);
    setError(null);

    try {
      const url = URL.createObjectURL(file);
      const type = file.type.startsWith('image') ? 'image' : 'video';

      const result: UploadResult = {
        url,
        type,
        size: file.size,
        name: file.name,
      };

      setLoading(false);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Upload failed';
      setError(errorMessage);
      setLoading(false);
      return null;
    }
  };

  const extractYoutubeId = (url: string): string | null => {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const getYoutubeEmbedUrl = (videoId: string): string => {
    return `https://www.youtube.com/embed/${videoId}`;
  };

  const validateYoutubeUrl = (url: string): boolean => {
    return !!extractYoutubeId(url);
  };

  return {
    uploadFile,
    extractYoutubeId,
    getYoutubeEmbedUrl,
    validateYoutubeUrl,
    loading,
    error,
  };
};
