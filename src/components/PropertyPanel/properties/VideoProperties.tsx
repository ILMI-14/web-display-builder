import React from 'react';
import { VideoWidgetData } from '@/types';
import { useMediaUpload } from '@/hooks';

interface VideoPropertiesProps {
  data: VideoWidgetData;
  onUpdate: (data: Partial<VideoWidgetData>) => void;
}

const VideoProperties: React.FC<VideoPropertiesProps> = ({ data, onUpdate }) => {
  const { uploadFile, validateYoutubeUrl } = useMediaUpload();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const result = await uploadFile(file);
      if (result) {
        onUpdate({ src: result.url, isYoutube: false });
      }
    }
  };

  const handleUrlInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    const isYoutube = validateYoutubeUrl(url);
    onUpdate({ src: url, isYoutube });
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-2">Upload Video</label>
        <input
          type="file"
          accept="video/*"
          onChange={handleFileUpload}
          className="w-full text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Atau URL Video / YouTube</label>
        <input
          type="text"
          value={data.src || ''}
          onChange={handleUrlInput}
          placeholder="https://youtube.com/watch?v=... atau file URL"
          className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={data.autoPlay || false}
            onChange={(e) => onUpdate({ autoPlay: e.target.checked })}
            className="rounded"
          />
          <span className="text-xs font-semibold text-gray-600">Auto Play</span>
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={data.muted || false}
            onChange={(e) => onUpdate({ muted: e.target.checked })}
            className="rounded"
          />
          <span className="text-xs font-semibold text-gray-600">Muted</span>
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={data.loop || false}
            onChange={(e) => onUpdate({ loop: e.target.checked })}
            className="rounded"
          />
          <span className="text-xs font-semibold text-gray-600">Loop</span>
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={data.controls !== false}
            onChange={(e) => onUpdate({ controls: e.target.checked })}
            className="rounded"
          />
          <span className="text-xs font-semibold text-gray-600">Show Controls</span>
        </label>
      </div>
    </div>
  );
};

export default VideoProperties;
