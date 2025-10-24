import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import TaskItem from "../components/TaskItem";

export default function CompletedScreen({ tasks, onToggle }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Выполненные задачи</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={onToggle} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f0f0f0" },
  title: { fontSize: 22, textAlign: "center", marginBottom: 10 },
});
