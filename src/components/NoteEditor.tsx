import { Plus, FileText, Image, PenTool } from 'lucide-react';
import type { Note, BlockType } from '../types/blocks';
import { TextBlockComponent } from './TextBlockComponent';
import { ImageBlockComponent } from './ImageBlockComponent';
import { WhiteboardBlockComponent } from './WhiteboardBlockComponent';

interface NoteEditorProps {
  note: Note;
  onAddBlock: (type: BlockType) => void;
  onUpdateBlock: (blockId: string, updates: any) => void;
  onDeleteBlock: (blockId: string) => void;
}

export const NoteEditor = ({
  note,
  onAddBlock,
  onUpdateBlock,
  onDeleteBlock,
}: NoteEditorProps) => {
  return (
    <div className="flex-1 h-screen overflow-y-auto bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{note.title}</h1>
          <p className="text-gray-500 text-sm">
            Last updated: {new Date(note.updatedAt).toLocaleString()}
          </p>
        </div>

        {/* Add Block Toolbar */}
        <div className="sticky top-0 z-20 bg-white border border-gray-200 rounded-lg p-4 mb-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">Add Block:</span>
            <button
              onClick={() => onAddBlock('text')}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <FileText className="w-4 h-4" />
              Text
            </button>
            <button
              onClick={() => onAddBlock('image')}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Image className="w-4 h-4" />
              Image
            </button>
            <button
              onClick={() => onAddBlock('whiteboard')}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <PenTool className="w-4 h-4" />
              Whiteboard
            </button>
          </div>
        </div>

        {/* Blocks */}
        <div className="space-y-6">
          {note.blocks.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <Plus className="w-16 h-16 mx-auto mb-4" />
              <p className="text-lg">No blocks yet. Add your first block above!</p>
            </div>
          ) : (
            note.blocks.map((block) => {
              const key = block.id;
              const commonProps = {
                onUpdate: (updates: any) => onUpdateBlock(block.id, updates),
                onDelete: () => onDeleteBlock(block.id),
              };

              switch (block.type) {
                case 'text':
                  return <TextBlockComponent key={key} block={block} {...commonProps} />;
                case 'image':
                  return <ImageBlockComponent key={key} block={block} {...commonProps} />;
                case 'whiteboard':
                  return <WhiteboardBlockComponent key={key} block={block} {...commonProps} />;
                default:
                  return null;
              }
            })
          )}
        </div>

        {/* Footer spacing */}
        <div className="h-20"></div>
      </div>
    </div>
  );
};
