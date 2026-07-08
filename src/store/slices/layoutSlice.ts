import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Layout, Widget } from '@/types';

interface LayoutState {
  layouts: Layout[];
  currentLayoutId?: string;
  currentLayout?: Layout;
  selectedWidgetId?: string;
  isDarkMode: boolean;
  isEditMode: boolean;
  zoom: number;
}

const initialState: LayoutState = {
  layouts: [],
  isDarkMode: false,
  isEditMode: true,
  zoom: 1,
};

const layoutSlice = createSlice({
  name: 'layout',
  initialState,
  reducers: {
    createLayout: (state, action: PayloadAction<Layout>) => {
      state.layouts.push(action.payload);
      state.currentLayoutId = action.payload.id;
      state.currentLayout = action.payload;
    },

    loadLayout: (state, action: PayloadAction<string>) => {
      const layout = state.layouts.find(l => l.id === action.payload);
      if (layout) {
        state.currentLayoutId = layout.id;
        state.currentLayout = { ...layout };
      }
    },

    updateLayout: (state, action: PayloadAction<Partial<Layout>>) => {
      if (state.currentLayout) {
        state.currentLayout = { ...state.currentLayout, ...action.payload, updatedAt: Date.now() };
        const index = state.layouts.findIndex(l => l.id === state.currentLayout?.id);
        if (index !== -1) {
          state.layouts[index] = state.currentLayout;
        }
      }
    },

    deleteLayout: (state, action: PayloadAction<string>) => {
      state.layouts = state.layouts.filter(l => l.id !== action.payload);
      if (state.currentLayoutId === action.payload) {
        state.currentLayoutId = undefined;
        state.currentLayout = undefined;
      }
    },

    addWidget: (state, action: PayloadAction<Widget>) => {
      if (state.currentLayout) {
        state.currentLayout.widgets.push(action.payload);
      }
    },

    updateWidget: (state, action: PayloadAction<Widget>) => {
      if (state.currentLayout) {
        const index = state.currentLayout.widgets.findIndex(w => w.id === action.payload.id);
        if (index !== -1) {
          state.currentLayout.widgets[index] = action.payload;
        }
      }
    },

    removeWidget: (state, action: PayloadAction<string>) => {
      if (state.currentLayout) {
        state.currentLayout.widgets = state.currentLayout.widgets.filter(
          w => w.id !== action.payload
        );
        if (state.selectedWidgetId === action.payload) {
          state.selectedWidgetId = undefined;
        }
      }
    },

    updateWidgetLayout: (state, action: PayloadAction<Array<{ i: string; x: number; y: number; w: number; h: number }>>) => {
      if (state.currentLayout) {
        action.payload.forEach(({ i, x, y, w, h }) => {
          const widget = state.currentLayout!.widgets.find(wd => wd.id === i);
          if (widget) {
            widget.x = x;
            widget.y = y;
            widget.w = w;
            widget.h = h;
          }
        });
      }
    },

    selectWidget: (state, action: PayloadAction<string | undefined>) => {
      state.selectedWidgetId = action.payload;
    },

    toggleDarkMode: (state) => {
      state.isDarkMode = !state.isDarkMode;
    },

    setEditMode: (state, action: PayloadAction<boolean>) => {
      state.isEditMode = action.payload;
    },

    setZoom: (state, action: PayloadAction<number>) => {
      state.zoom = Math.max(0.5, Math.min(2, action.payload));
    },

    loadLayoutsFromStorage: (state, action: PayloadAction<Layout[]>) => {
      state.layouts = action.payload;
    },
  },
});

export default layoutSlice.reducer;
export const {
  createLayout,
  loadLayout,
  updateLayout,
  deleteLayout,
  addWidget,
  updateWidget,
  removeWidget,
  updateWidgetLayout,
  selectWidget,
  toggleDarkMode,
  setEditMode,
  setZoom,
  loadLayoutsFromStorage,
} = layoutSlice.actions;
