import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ActiveScreen from "./screens/ActiveScreen";
import CompletedScreen from "./screens/CompletedScreen";
import DeletedScreen from "./screens/DeletedScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text, completed: false, deleted: false }]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, deleted: true } : t));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: newText } : t));
  };

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Активные">
          {() => <ActiveScreen tasks={tasks} onAdd={addTask} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask} />}
        </Tab.Screen>
        <Tab.Screen name="Выполненные">
          {() => <CompletedScreen tasks={tasks.filter(t => t.completed && !t.deleted)} onToggle={toggleTask} />}
        </Tab.Screen>
        <Tab.Screen name="Удалённые">
          {() => <DeletedScreen tasks={tasks.filter(t => t.deleted)} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
