import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import TaskItem from "../components/TaskItem";

export default function ActiveScreen({ tasks, onAdd, onToggle, onDelete, onEdit }) {
  const [text, setText] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Активные задачи</Text>

      <View style={styles.addBox}>
        <TextInput
          placeholder="Новая задача..."
          value={text}
          onChangeText={setText}
          style={styles.input}
        />
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => {
            if (text.trim()) {
              onAdd(text);
              setText("");
            }
          }}
        >
          <Text style={styles.addText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks.filter(t => !t.completed && !t.deleted)}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f0f0f0" },
  title: { fontSize: 22, textAlign: "center", marginBottom: 10 },
  addBox: { flexDirection: "row", marginBottom: 10 },
  input: { flex: 1, borderWidth: 1, borderRadius: 8, padding: 8, backgroundColor: "#fff" },
  addBtn: {
    marginLeft: 8,
    backgroundColor: "#dec83aff",
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  addText: { fontSize: 24, color: "#fff" },
});
