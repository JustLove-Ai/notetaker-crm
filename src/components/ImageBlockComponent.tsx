import { useState } from 'react';
import { Trash2, Edit2, Check, Upload } from 'lucide-react';
import type { ImageBlock } from '../types/blocks';

interface ImageBlockComponentProps {
  block: ImageBlock;
  onUpdate: (updates: Partial<ImageBlock>) => void;
  onDelete: () => void;
}

export const ImageBlockComponent = ({ block, onUpdate, onDelete }: ImageBlockComponentProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [url, setUrl] = useState(block.url);
  const [alt, setAlt] = useState(block.alt);
  const [caption, setCaption] = useState(block.caption || '');

  const handleSave = () => {
    onUpdate({ url, alt, caption });
    setIsEditing(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="group relative bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      {/* Action Buttons */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 z-10">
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
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Image
            </label>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded cursor-pointer hover:bg-purple-700 transition-colors">
                <Upload className="w-4 h-4" />
                Choose File
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
              <span className="text-sm text-gray-500">or enter URL below</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image URL
            </label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="https://example.com/image.jpg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Alt Text
            </label>
            <input
              type="text"
              value={alt}
              onChange={(e) => setAlt(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Description of the image"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Caption (optional)
            </label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Image caption"
            />
          </div>
        </div>
      ) : (
        <div>
          {block.url ? (
            <>
              <img
                src={block.url}
                alt={block.alt}
                className="max-w-full h-auto rounded-lg"
              />
              {block.caption && (
                <p className="mt-2 text-sm text-gray-600 text-center italic">
                  {block.caption}
                </p>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400 border-2 border-dashed border-gray-300 rounded-lg">
              <Upload className="w-12 h-12 mb-2" />
              <p className="text-sm">No image added. Click edit to add an image.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
