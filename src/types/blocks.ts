export type BlockType = 'text' | 'image' | 'whiteboard';

export interface BaseBlock {
  id: string;
  type: BlockType;
  createdAt: Date;
  updatedAt: Date;
}

export interface TextBlock extends BaseBlock {
  type: 'text';
  content: string;
}

export interface ImageBlock extends BaseBlock {
  type: 'image';
  url: string;
  alt: string;
  caption?: string;
}

export interface WhiteboardBlock extends BaseBlock {
  type: 'whiteboard';
  snapshot?: string; // TLDraw snapshot data
}

export type Block = TextBlock | ImageBlock | WhiteboardBlock;

export interface Note {
  id: string;
  title: string;
  blocks: Block[];
  createdAt: Date;
  updatedAt: Date;
  tags?: string[];
}
