import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import {
  CheckCircle,
  Circle,
  Trash2,
  Edit3,
  Calendar,
  Clock,
} from "lucide-react-native";
import { TODO_ITEMS_PROPS } from "../types/todoTypes";

const TodoItem = ({ todo, onDelete, onToggle, onUpdate }: TODO_ITEMS_PROPS) => {
  const isCompleted = todo.completed;

  return (
    <View style={styles.card}>
      {/* Header: Status Icon & Title */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => onToggle(todo.id)}
          style={styles.iconContainer}
        >
          {isCompleted ? (
            <CheckCircle color="#10b981" size={28} strokeWidth={2.5} />
          ) : (
            <Circle color="#9ca3af" size={28} strokeWidth={2} />
          )}
        </TouchableOpacity>

        <View style={styles.titleContainer}>
          <Text style={[styles.title, isCompleted && styles.completedTitle]}>
            {todo.text}
          </Text>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Calendar color="#6b7280" size={14} strokeWidth={2} />
              <Text style={styles.metaText}>{todo.date_created}</Text>
            </View>
            <View style={styles.metaItem}>
              <Clock color="#6b7280" size={14} strokeWidth={2} />
              <Text style={styles.metaText}>{todo.time_created}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Status Badge */}
      <View
        style={[
          styles.badge,
          isCompleted ? styles.badgeCompleted : styles.badgePending,
        ]}
      >
        <Text
          style={[styles.badgeText, isCompleted && styles.badgeTextCompleted]}
        >
          {isCompleted ? "COMPLETED" : "PENDING"}
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => onUpdate(todo.id, todo.text)}
        >
          <Edit3 color="#3b82f6" size={20} strokeWidth={2} />
          <Text style={styles.actionText}>Update</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.deleteActionButton]}
          onPress={() => onDelete(todo.id)}
        >
          <Trash2 color="#ef4444" size={20} strokeWidth={2} />
          <Text style={[styles.actionText, styles.deleteActionText]}>
            Delete
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    // iOS Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Android Shadow
    elevation: 3,
    borderWidth: 1,
    borderColor: "#f3f4f6",
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  iconContainer: {
    paddingTop: 2,
    paddingRight: 12,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 6,
    lineHeight: 24,
  },
  completedTitle: {
    textDecorationLine: "line-through",
    color: "#9ca3af",
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: "#6b7280",
    fontWeight: "500",
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  badgePending: {
    backgroundColor: "#fef3c7",
  },
  badgeCompleted: {
    backgroundColor: "#d1fae5",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#92400e",
  },
  badgeTextCompleted: {
    color: "#065f46",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
    paddingTop: 12,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#eff6ff",
  },
  deleteActionButton: {
    backgroundColor: "#fef2f2",
  },
  actionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2563eb",
  },
  deleteActionText: {
    color: "#dc2626",
  },
});

export default TodoItem;
