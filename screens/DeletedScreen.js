import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

export default function DeletedScreen({ tasks }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Удалённые задачи</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Text style={styles.text}>🗑️ {item.text}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f0f0f0" },
  title: { fontSize: 22, textAlign: "center", marginBottom: 10 },
  text: { fontSize: 18, backgroundColor: "#fff", padding: 10, borderRadius: 8, marginVertical: 5 },
});
