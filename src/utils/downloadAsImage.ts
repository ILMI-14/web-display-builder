export const downloadAsImage = async (element: HTMLElement, filename: string = 'layout.png'): Promise<void> => {
  try {
    const canvas = await (window as any).html2canvas(element);
    const link = document.createElement('a');
    link.href = canvas.toDataURL();
    link.download = filename;
    link.click();
  } catch (error) {
    console.error('Failed to download as image:', error);
    alert('Failed to download as image');
  }
};
