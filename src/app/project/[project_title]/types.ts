export type ProjectInfo = {
  id: string;
  title: string;
  description?: string;
  teamMembers: number[];
  isOwner: boolean;
};