export type ColumnId = "inbox" | "today" | "this-week" | "later";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  completedOn?: string;
  columnId: ColumnId;
  userId?: number;
}
