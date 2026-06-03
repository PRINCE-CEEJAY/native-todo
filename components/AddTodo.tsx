import React from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";
import { Plus, Edit3, Send } from "lucide-react-native";
import { ADD_TODO_PROPS } from "../types/todoTypes";

const AddTodo = ({
  editingId,
  todoInput,
  onAdd,
  setTodoInput,
}: ADD_TODO_PROPS) => {
  const isEditing = editingId !== null;

  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          value={todoInput}
          onChangeText={setTodoInput}
          placeholder="What needs to be done?"
          placeholderTextColor="#9ca3af"
          multiline
        />
      </View>

      <TouchableOpacity
        style={[styles.button, isEditing && styles.buttonEdit]}
        onPress={onAdd}
        activeOpacity={0.8}
      >
        {isEditing ? (
          <Edit3 color="#ffffff" size={20} strokeWidth={2.5} />
        ) : (
          <Send color="#ffffff" size={20} strokeWidth={2.5} />
        )}
        <Text style={styles.buttonText}>
          {isEditing ? "UPDATE TODO" : "ADD TODO"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    // Optional: Add shadow if floating above content
    // shadowColor: '#000', shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 4,
  },
  inputWrapper: {
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginBottom: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  input: {
    fontSize: 16,
    color: "#1f2937",
    lineHeight: 24,
    minHeight: 50,
    textAlignVertical: "top", // Ensures multiline text starts at top
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563eb", // Blue for Add
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonEdit: {
    backgroundColor: "#d97706", // Amber for Update
    shadowColor: "#d97706",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});

export default AddTodo;
