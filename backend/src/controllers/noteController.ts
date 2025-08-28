import { Request, Response } from 'express';
import Note from '../models/Note';

export async function createNote(req: Request, res: Response) {
  const { content } = req.body;
  if (!content) return res.status(400).json({ message: 'Note content required' });
  const note = await Note.create({ user: (req.user as any).id, content });
  res.json(note);
}

export async function deleteNote(req: Request, res: Response) {
  const { id } = req.params;
  const note = await Note.findOneAndDelete({ _id: id, user: (req.user as any).id });
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json({ message: 'Note deleted' });
}

export async function getNotes(req: Request, res: Response) {
  const notes = await Note.find({ user: (req.user as any).id });
  res.json(notes);
}
