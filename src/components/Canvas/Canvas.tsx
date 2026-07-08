import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import GridLayout, { Layouts } from 'react-grid-layout';
import { updateWidgetLayout, selectWidget } from '@/store/slices/layoutSlice';
import { RootState } from '@/store';
import WidgetRenderer from '../Widget/WidgetRenderer';

const Canvas: React.FC = () => {
  const dispatch = useDispatch();
  const { currentLayout, isEditMode, zoom } = useSelector((state: RootState) => state.layout);

  const handleLayoutChange = useCallback((layout: Layouts) => {
    const updates = layout.map(item => ({
      i: item.i,
      x: item.x,
      y: item.y,
      w: item.w,
      h: item.h,
    }));
    dispatch(updateWidgetLayout(updates));
  }, [dispatch]);

  if (!currentLayout) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-600 mb-2">Belum ada layout</h2>
          <p className="text-gray-500">Buat layout baru dari sidebar</p>
        </div>
      </div>
    );
  }

  const layout = currentLayout.widgets.map(widget => ({
    i: widget.id,
    x: widget.x,
    y: widget.y,
    w: widget.w,
    h: widget.h,
    static: !isEditMode || widget.static,
  }));

  return (
    <div
      className="flex-1 overflow-auto p-8 bg-gray-100"
      style={{
        backgroundColor: currentLayout.backgroundColor || '#f3f4f6',
        backgroundImage: currentLayout.backgroundImage ? `url(${currentLayout.backgroundImage})` : 'none',
      }}
    >
      <div
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: 'top left',
          marginRight: `${(zoom - 1) * 100}%`,
        }}
      >
        <GridLayout
          className="react-grid-layout"
          layout={layout}
          onLayoutChange={handleLayoutChange}
          cols={12}
          rowHeight={30}
          width={1200}
          isDraggable={isEditMode}
          isResizable={isEditMode}
          compactType="vertical"
          preventCollision={false}
          useCSSTransforms={true}
        >
          {currentLayout.widgets.map(widget => (
            <div
              key={widget.id}
              className="grid-item"
              onClick={() => dispatch(selectWidget(widget.id))}
            >
              <WidgetRenderer widget={widget} />
            </div>
          ))}
        </GridLayout>
      </div>
    </div>
  );
};

export default Canvas;
