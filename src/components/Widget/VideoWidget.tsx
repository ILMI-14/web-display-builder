import React from 'react';
import { VideoWidgetData } from '@/types';
import ReactPlayer from 'react-player';

interface VideoWidgetProps {
  data: VideoWidgetData;
}

const VideoWidget: React.FC<VideoWidgetProps> = ({ data }) => {
  if (!data.src) {
    return (
      <div className="w-full h-full bg-gray-900 flex items-center justify-center rounded">
        <p className="text-gray-400 text-sm">Pilih Video</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full rounded overflow-hidden">
      <ReactPlayer
        url={data.src}
        controls={data.controls !== false}
        autoPlay={data.autoPlay || false}
        muted={data.muted || false}
        loop={data.loop || false}
        playing={data.autoPlay || false}
        width="100%"
        height="100%"
        config={{
          youtube: {
            playerVars: { showinfo: 1 },
          },
          file: {
            attributes: {
              controlsList: 'nodownload',
            },
          },
        }}
      />
    </div>
  );
};

export default VideoWidget;
