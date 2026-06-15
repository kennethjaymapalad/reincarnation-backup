export interface ArchivalLog {
  id: string;
  timestamp: string;
  title: string;
  category: "SYSTEM" | "MEMORY" | "TRANSMISSION" | "SECURITY";
  content: string;
  checksum: string;
  encrypted: boolean;
}

export interface MemoryFile {
  id: string;
  name: string;
  size: string;
  hash: string;
  type: string;
  content: string;
  uploadedAt: string;
}

export interface StoryNode {
  id: string;
  title: string;
  text: string;
  choices: StoryChoice[];
}

export interface StoryChoice {
  text: string;
  nextNodeId: string;
}
