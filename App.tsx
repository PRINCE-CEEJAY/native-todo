import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Text,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import TodoItem from "./components/TodoItem";
import AddTodo from "./components/AddTodo";
import { TODO } from "./types/todoTypes";
import { ClipboardList } from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const [todoInput, setTodoInput] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [todos, setTodos] = useState<TODO[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // GET STORED TODOS ON INITIAL MOUNT
  useEffect(() => {
    const getStoredTodos = async () => {
      setIsLoading(true);
      try {
        const stored = await AsyncStorage.getItem("native-todos");
        if (stored) setTodos(JSON.parse(stored));
      } catch (error) {
        console.log("Error occured while fetching stored todos", error);
      } finally {
        setIsLoading(false);
      }
    };
    getStoredTodos();
  }, []);

  // STORE TODOS WHEN DATA IS NOT LOADING
  useEffect(() => {
    if (!isLoading) {
      const persistTodos = async () => {
        try {
          await AsyncStorage.setItem("native-todos", JSON.stringify(todos));
        } catch (error) {
          console.log(error);
        }
      };
      persistTodos();
    }
  }, [todos, isLoading]);

  useEffect(() => {
    console.log("Current Todos: ", todos);
  }, [todos, isLoading]);

  const startEditing = (todo: TODO) => {
    setEditingId(todo.id);
    setTodoInput(todo.text);
  };

  const handleAddTodo = () => {
    if (!todoInput.trim()) return;
    if (editingId != null) {
      handleUpdateTodo(editingId);
      return;
    }
    const newTodo = {
      id: Date.now(),
      text: todoInput,
      completed: false,
      date_created: new Date().toLocaleDateString(),
      time_created: new Date().toLocaleTimeString(),
    };
    setTodos((prev) => [...prev, newTodo]);
    setEditingId(null);
    setTodoInput("");
  };

  const handleDeleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleUpdateTodo = (id: number) => {
    const updatedTodo = todos.map((todo) =>
      todo.id == id ? { ...todo, text: todoInput } : todo,
    );
    setTodos(updatedTodo);
    setTodoInput("");
    setEditingId(null);
  };

  const handleToggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id == id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const renderItem = ({ item }: { item: TODO }) => (
    <TodoItem
      todo={item}
      onDelete={() => handleDeleteTodo(item.id)}
      onToggle={() => handleToggleTodo(item.id)}
      onUpdate={() => startEditing(item)}
    />
  );

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#f3f4f6" />

        {/* Header */}
        <View style={styles.header}>
          <ClipboardList color="#4b5563" size={32} strokeWidth={2} />
          <Text style={styles.headerTitle}>My Tasks</Text>
          <Text style={styles.headerSubtitle}>
            {todos.length} {todos.length === 1 ? "Task" : "Tasks"} Pending
          </Text>
        </View>

        {/* KeyboardAvoidingView now wraps BOTH Input and List */}
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
          keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
        >
          {/* 1. AddTodo is now at the top of the scrollable/avoiding area */}
          <View style={styles.inputContainer}>
            <AddTodo
              todoInput={todoInput}
              editingId={editingId}
              setTodoInput={setTodoInput}
              onAdd={handleAddTodo}
            />
          </View>

          {/* 2. FlatList follows the input */}
          <FlatList
            data={todos}
            renderItem={renderItem}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>
                  No tasks yet. Add one above!
                </Text>
              </View>
            }
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },
  header: {
    padding: 24,
    paddingBottom: 16,
    alignItems: "center",
    backgroundColor: "#f3f4f6",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    marginTop: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 4,
    fontWeight: "500",
  },
  keyboardView: {
    flex: 1,
  },
  inputContainer: {
    // Optional: Add padding/margin specifically for the input area if needed
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: "#f3f4f6", // Match background to blend in
  },
  listContent: {
    paddingBottom: 20,
    // Ensure the list doesn't overlap the input if scrolling up
    paddingTop: 8,
  },
  emptyState: {
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    color: "#9ca3af",
    fontSize: 16,
    fontStyle: "italic",
  },
});
