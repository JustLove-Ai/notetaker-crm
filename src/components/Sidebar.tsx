import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FileText, TrendingUp, Activity } from 'lucide-react';
import type { Note } from '../types/blocks';

interface SidebarProps {
  notes: Note[];
  currentNoteId: string;
  onNoteSelect: (noteId: string) => void;
  onCreateNote: () => void;
}

export const Sidebar = ({ notes, currentNoteId, onNoteSelect, onCreateNote }: SidebarProps) => {
  // Calculate statistics
  const totalNotes = notes.length;
  const totalBlocks = notes.reduce((sum, note) => sum + note.blocks.length, 0);
  const blocksByType = notes.reduce(
    (acc, note) => {
      note.blocks.forEach((block) => {
        acc[block.type] = (acc[block.type] || 0) + 1;
      });
      return acc;
    },
    {} as Record<string, number>
  );

  // Chart data
  const blockTypeData = [
    { name: 'Text', value: blocksByType.text || 0, color: '#8b5cf6' },
    { name: 'Image', value: blocksByType.image || 0, color: '#3b82f6' },
    { name: 'Whiteboard', value: blocksByType.whiteboard || 0, color: '#10b981' },
  ];

  const activityData = notes.slice(-7).map((note, idx) => ({
    name: `Day ${idx + 1}`,
    blocks: note.blocks.length,
  }));

  return (
    <div className="w-80 bg-gray-900 text-white h-screen overflow-y-auto flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-2xl font-bold mb-2">Visual Note CRM</h1>
        <p className="text-gray-400 text-sm">Organize your ideas visually</p>
      </div>

      {/* Stats Overview */}
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <Activity className="w-5 h-5 mr-2" />
          Overview
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <FileText className="w-5 h-5 text-purple-400" />
            </div>
            <div className="text-2xl font-bold">{totalNotes}</div>
            <div className="text-xs text-gray-400">Total Notes</div>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div className="text-2xl font-bold">{totalBlocks}</div>
            <div className="text-xs text-gray-400">Total Blocks</div>
          </div>
        </div>
      </div>

      {/* Block Type Distribution */}
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-lg font-semibold mb-4">Block Distribution</h2>
        <ResponsiveContainer width="100%" height={150}>
          <PieChart>
            <Pie
              data={blockTypeData}
              cx="50%"
              cy="50%"
              innerRadius={30}
              outerRadius={60}
              paddingAngle={5}
              dataKey="value"
            >
              {blockTypeData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        <div className="mt-2 space-y-1">
          {blockTypeData.map((item) => (
            <div key={item.name} className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                <div
                  className="w-3 h-3 rounded-full mr-2"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-gray-300">{item.name}</span>
              </div>
              <span className="text-gray-400">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Chart */}
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={activityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
            <YAxis stroke="#9ca3af" fontSize={12} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1f2937', border: 'none' }}
              labelStyle={{ color: '#fff' }}
            />
            <Bar dataKey="blocks" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Notes List */}
      <div className="p-6 flex-1">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Your Notes</h2>
          <button
            onClick={onCreateNote}
            className="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded text-sm transition-colors"
          >
            + New
          </button>
        </div>
        <div className="space-y-2">
          {notes.map((note) => (
            <button
              key={note.id}
              onClick={() => onNoteSelect(note.id)}
              className={`w-full text-left p-3 rounded-lg transition-colors ${
                currentNoteId === note.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-800 hover:bg-gray-700 text-gray-200'
              }`}
            >
              <div className="font-medium truncate">{note.title}</div>
              <div className="text-xs text-gray-400 mt-1">
                {note.blocks.length} blocks
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
