import { Sidebar } from './components/Sidebar';
import { NoteEditor } from './components/NoteEditor';
import { useNotes } from './hooks/useNotes';

function App() {
  const {
    notes,
    currentNote,
    currentNoteId,
    setCurrentNoteId,
    addBlock,
    updateBlock,
    deleteBlock,
    createNote,
  } = useNotes();

  const handleCreateNote = () => {
    const title = prompt('Enter note title:');
    if (title) {
      createNote(title);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        notes={notes}
        currentNoteId={currentNoteId}
        onNoteSelect={setCurrentNoteId}
        onCreateNote={handleCreateNote}
      />
      {currentNote ? (
        <NoteEditor
          note={currentNote}
          onAddBlock={addBlock}
          onUpdateBlock={updateBlock}
          onDeleteBlock={deleteBlock}
        />
      ) : (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-700 mb-4">No Note Selected</h2>
            <p className="text-gray-500">Select a note from the sidebar or create a new one.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
