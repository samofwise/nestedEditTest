import { useState, useEffect, useRef, forwardRef } from 'react';
import { useFormStore } from '../../store/formStore';

const SectionEditorPane = forwardRef<HTMLDivElement, Props>(
  ({ sectionId, onClose }, ref) => {
    const updateById = useFormStore((state) => state.updateById);
    const section = useFormStore((state) => state.getElementById(sectionId));
    const paneRef = useRef<HTMLDivElement>(null);
    const [backgroundColor, setBackgroundColor] = useState(
      (section as any)?.backgroundColor || '#ffffff'
    );

    // Update local state when section changes
    useEffect(() => {
      if (section) {
        setBackgroundColor((section as any)?.backgroundColor || '#ffffff');
      }
    }, [section]);

    // Combine refs
    useEffect(() => {
      if (ref) {
        if (typeof ref === 'function') {
          ref(paneRef.current);
        } else {
          ref.current = paneRef.current;
        }
      }
    }, [ref]);

    // Close on click outside (optional, since blur will handle it)
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          paneRef.current &&
          !paneRef.current.contains(event.target as Node)
        ) {
          onClose();
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [onClose]);

    const handleColorChange = (color: string) => {
      setBackgroundColor(color);
      updateById(sectionId, { backgroundColor: color });
    };

    return (
      <div
        ref={paneRef}
        className="fixed top-4 right-4 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-50 min-w-[250px]"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Section Editor
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Background Color
            </label>
            <div className="flex gap-2 items-center">
              <input
                type="color"
                value={backgroundColor}
                onChange={(e) => handleColorChange(e.target.value)}
                className="w-12 h-10 rounded border border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={backgroundColor}
                onChange={(e) => handleColorChange(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                placeholder="#ffffff"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }
);

SectionEditorPane.displayName = 'SectionEditorPane';

export default SectionEditorPane;

interface Props {
  sectionId: string;
  onClose: () => void;
}
