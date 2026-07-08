// Widget Types
export type WidgetType = 'image' | 'video' | 'text' | 'gallery' | 'carousel' | 'shape' | 'button' | 'grid';

export interface Widget {
  id: string;
  type: WidgetType;
  x: number;
  y: number;
  w: number;
  h: number;
  static?: boolean;
  data: WidgetData;
}

export interface WidgetData {
  [key: string]: any;
}

export interface ImageWidgetData extends WidgetData {
  src: string;
  alt?: string;
  objectFit?: 'cover' | 'contain' | 'fill';
  borderRadius?: number;
  brightness?: number;
  contrast?: number;
  saturation?: number;
}

export interface VideoWidgetData extends WidgetData {
  src: string;
  isYoutube?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  poster?: string;
}

export interface TextWidgetData extends WidgetData {
  content: string;
  fontSize?: number;
  fontWeight?: 'normal' | 'bold' | 'lighter';
  textAlign?: 'left' | 'center' | 'right';
  color?: string;
  backgroundColor?: string;
  padding?: number;
  borderRadius?: number;
}

export interface GalleryWidgetData extends WidgetData {
  images: string[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showThumbnails?: boolean;
  imageObjectFit?: 'cover' | 'contain';
}

export interface CarouselWidgetData extends WidgetData {
  items: string[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showArrows?: boolean;
  showDots?: boolean;
  animationType?: 'fade' | 'slide';
}

export interface ShapeWidgetData extends WidgetData {
  shape: 'rectangle' | 'circle' | 'triangle';
  fillColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  opacity?: number;
}

export interface ButtonWidgetData extends WidgetData {
  label: string;
  onClick?: string;
  backgroundColor?: string;
  textColor?: string;
  borderRadius?: number;
  fontSize?: number;
  fontWeight?: 'normal' | 'bold';
}

export interface Layout {
  id: string;
  name: string;
  description?: string;
  widgets: Widget[];
  backgroundColor?: string;
  backgroundImage?: string;
  createdAt: number;
  updatedAt: number;
  thumbnail?: string;
}

export interface AppState {
  layouts: Layout[];
  currentLayoutId?: string;
  selectedWidgetId?: string;
  isDarkMode: boolean;
  isEditMode: boolean;
  zoom: number;
}
