export interface TODO {
  id: number;
  text: string;
  completed: boolean;
  date_created: string;
  time_created: string;
}

export interface ADD_TODO_PROPS {
  todoInput: string;
  editingId: number | null;
  setTodoInput: React.Dispatch<React.SetStateAction<string>>;
  onAdd: () => void;
}

export interface TODO_ITEMS_PROPS {
  todo: TODO;
  onDelete: (id: number) => void;
  onUpdate: (id: number, newText: string) => void;
  onToggle: (id: number) => void;
}
