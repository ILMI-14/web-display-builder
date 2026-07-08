import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, Save, Eye, EyeOff, Moon, Sun, Plus, Download } from 'lucide-react';
import { toggleDarkMode, setEditMode, setZoom } from '@/store/slices/layoutSlice';
import { RootState } from '@/store';

interface TopBarProps {
  onTogglePanel: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ onTogglePanel }) => {
  const dispatch = useDispatch();
  const { isDarkMode, isEditMode, zoom } = useSelector((state: RootState) => state.layout);
  const [layoutName, setLayoutName] = useState('Layout Saya');

  return (
    <div className={`flex items-center justify-between px-6 py-4 border-b ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Menu className="w-6 h-6 text-gray-600" />
          <input
            type="text"
            value={layoutName}
            onChange={(e) => setLayoutName(e.target.value)}
            className={`text-lg font-bold px-2 py-1 rounded ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-gray-100'}`}
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-2 rounded border">
          <button
            onClick={() => dispatch(setZoom(zoom - 0.1))}
            className="text-sm font-semibold hover:bg-gray-100 px-2 py-1 rounded"
          >
            −
          </button>
          <span className="text-sm font-semibold w-12 text-center">{Math.round(zoom * 100)}%</span>
          <button
            onClick={() => dispatch(setZoom(zoom + 0.1))}
            className="text-sm font-semibold hover:bg-gray-100 px-2 py-1 rounded"
          >
            +
          </button>
        </div>

        <button
          onClick={() => dispatch(setEditMode(!isEditMode))}
          className="flex items-center gap-2 px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
        >
          {isEditMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          {isEditMode ? 'Edit' : 'Preview'}
        </button>

        <button className="flex items-center gap-2 px-4 py-2 rounded border hover:bg-gray-100">
          <Plus className="w-4 h-4" />
          Baru
        </button>

        <button className="flex items-center gap-2 px-4 py-2 rounded border hover:bg-gray-100">
          <Save className="w-4 h-4" />
          Simpan
        </button>

        <button className="flex items-center gap-2 px-4 py-2 rounded border hover:bg-gray-100">
          <Download className="w-4 h-4" />
          Ekspor
        </button>

        <button
          onClick={() => dispatch(toggleDarkMode())}
          className="p-2 rounded hover:bg-gray-100"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <button
          onClick={onTogglePanel}
          className="p-2 rounded hover:bg-gray-100"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default TopBar;
