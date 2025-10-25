import { useState } from 'react';
import { Trash2, Edit2, Check } from 'lucide-react';
import type { TextBlock } from '../types/blocks';

interface TextBlockComponentProps {
  block: TextBlock;
  onUpdate: (updates: Partial<TextBlock>) => void;
  onDelete: () => void;
}

export const TextBlockComponent = ({ block, onUpdate, onDelete }: TextBlockComponentProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(block.content);

  const handleSave = () => {
    onUpdate({ content });
    setIsEditing(false);
  };

  return (
    <div className="group relative bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      {/* Action Buttons */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
        {isEditing ? (
          <button
            onClick={handleSave}
            className="p-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
          >
            <Check className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            <Edit2 className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={onDelete}
          className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      {isEditing ? (
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full min-h-[200px] p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono"
          placeholder="Type your content here... (Markdown supported)"
          autoFocus
        />
      ) : (
        <div className="prose max-w-none">
          {content ? (
            <div className="whitespace-pre-wrap">{content}</div>
          ) : (
            <p className="text-gray-400 italic">Empty text block. Click edit to add content.</p>
          )}
        </div>
      )}
    </div>
  );
};
