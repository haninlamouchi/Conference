export interface Conference {
  id: number;
  title: string;
  description: string;
  category: string;
  place: string;
  date: Date;
  maxParticipants: number;
  nbParticipants: number;
}