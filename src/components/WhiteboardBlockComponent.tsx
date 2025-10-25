import { Trash2 } from 'lucide-react';
import { Tldraw } from 'tldraw';
import 'tldraw/tldraw.css';
import type { WhiteboardBlock } from '../types/blocks';

interface WhiteboardBlockComponentProps {
  block: WhiteboardBlock;
  onUpdate: (updates: Partial<WhiteboardBlock>) => void;
  onDelete: () => void;
}

export const WhiteboardBlockComponent = ({
  onDelete,
}: WhiteboardBlockComponentProps) => {
  return (
    <div className="group relative bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      {/* Action Buttons */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 z-10">
        <button
          onClick={onDelete}
          className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Whiteboard */}
      <div className="h-[500px] border border-gray-300 rounded-lg overflow-hidden">
        <Tldraw
          onMount={(editor) => {
            // Auto-save on changes
            editor.on('change', () => {
              // You can implement snapshot saving here
              // const snapshot = editor.getSnapshot();
              // onUpdate({ snapshot: JSON.stringify(snapshot) });
            });
          }}
        />
      </div>
      <p className="text-xs text-gray-500 mt-2">
        Use the tools above to draw, add shapes, text, and more!
      </p>
    </div>
  );
};
