export const generateId = (prefix: string = 'item'): string => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const generateWidgetId = (): string => {
  return generateId('widget');
};

export const generateLayoutId = (): string => {
  return generateId('layout');
};
