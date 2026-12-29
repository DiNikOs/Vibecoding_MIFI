export interface Note {
  id: number;
  title: string;
  category: string;
}

export type RequestStatus = 'loading' | 'ready' | 'error';
