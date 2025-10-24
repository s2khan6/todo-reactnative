import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  return (
    <View style={styles.task}>
      {editing ? (
        <TextInput
          style={styles.input}
          value={newText}
          onChangeText={setNewText}
          onSubmitEditing={() => {
            onEdit(task.id, newText);
            setEditing(false);
          }}
        />
      ) : (
        <TouchableOpacity onPress={() => onToggle(task.id)}>
          <Text style={[styles.text, task.completed && styles.done]}>
            {task.text}
          </Text>
        </TouchableOpacity>
      )}

      <View style={styles.buttons}>
        <TouchableOpacity onPress={() => setEditing(!editing)}>
          <Text style={styles.edit}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(task.id)}>
          <Text style={styles.delete}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  task: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 10,
    marginVertical: 5,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  text: { fontSize: 18 },
  done: { textDecorationLine: "line-through", color: "gray" },
  buttons: { flexDirection: "row" },
  edit: { marginRight: 10 },
  delete: { color: "red" },
  input: { borderBottomWidth: 1, fontSize: 18, flex: 1 },
});
