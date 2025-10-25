import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Note, Block, BlockType } from '../types/blocks';

export const useNotes = () => {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: uuidv4(),
      title: 'Welcome to Visual Note CRM',
      blocks: [
        {
          id: uuidv4(),
          type: 'text',
          content: '# Getting Started\n\nWelcome to your visual note-taking CRM! Click the buttons above to add different types of content blocks.',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
      tags: ['welcome', 'tutorial'],
    },
  ]);
  const [currentNoteId, setCurrentNoteId] = useState<string>(notes[0]?.id);

  const currentNote = notes.find((note) => note.id === currentNoteId);

  const addBlock = useCallback((type: BlockType) => {
    let newBlock: Block;

    if (type === 'text') {
      newBlock = {
        id: uuidv4(),
        type: 'text',
        content: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    } else if (type === 'image') {
      newBlock = {
        id: uuidv4(),
        type: 'image',
        url: '',
        alt: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    } else {
      newBlock = {
        id: uuidv4(),
        type: 'whiteboard',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }

    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === currentNoteId
          ? {
              ...note,
              blocks: [...note.blocks, newBlock],
              updatedAt: new Date(),
            }
          : note
      )
    );
  }, [currentNoteId]);

  const updateBlock = useCallback((blockId: string, updates: any) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === currentNoteId
          ? {
              ...note,
              blocks: note.blocks.map((block) =>
                block.id === blockId
                  ? { ...block, ...updates, updatedAt: new Date() } as Block
                  : block
              ),
              updatedAt: new Date(),
            }
          : note
      )
    );
  }, [currentNoteId]);

  const deleteBlock = useCallback((blockId: string) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === currentNoteId
          ? {
              ...note,
              blocks: note.blocks.filter((block) => block.id !== blockId),
              updatedAt: new Date(),
            }
          : note
      )
    );
  }, [currentNoteId]);

  const createNote = useCallback((title: string) => {
    const newNote: Note = {
      id: uuidv4(),
      title,
      blocks: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setNotes((prevNotes) => [...prevNotes, newNote]);
    setCurrentNoteId(newNote.id);
  }, []);

  return {
    notes,
    currentNote,
    currentNoteId,
    setCurrentNoteId,
    addBlock,
    updateBlock,
    deleteBlock,
    createNote,
  };
};
