import React from 'react';
import { TextWidgetData } from '@/types';

interface TextWidgetProps {
  data: TextWidgetData;
}

const TextWidget: React.FC<TextWidgetProps> = ({ data }) => {
  return (
    <div
      className="w-full h-full flex items-center justify-center rounded p-4"
      style={{
        backgroundColor: data.backgroundColor || 'transparent',
        borderRadius: data.borderRadius || 0,
      }}
    >
      <p
        style={{
          fontSize: `${data.fontSize || 16}px`,
          fontWeight: data.fontWeight || 'normal',
          textAlign: data.textAlign || 'left',
          color: data.color || '#000000',
          padding: `${data.padding || 0}px`,
          wordBreak: 'break-word',
        }}
      >
        {data.content || 'Teks'}
      </p>
    </div>
  );
};

export default TextWidget;
