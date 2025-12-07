import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import ExerciseProvider from "./context/ExerciseContext";

import HomeScreen from "./screens/HomeScreen";
import DetailScreen from "./screens/DetailScreen";
import AddExerciseScreen from "./screens/AddExerciseScreen";
import CompletedExercisesScreen from "./screens/CompletedExercisesScreen";

import "nativewind/tailwind.css";

const Stack = createStackNavigator();

export default function App() {
  return (
    <ExerciseProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Details" component={DetailScreen} />
          <Stack.Screen name="AddExercise" component={AddExerciseScreen} />
          <Stack.Screen name="CompletedExercises" component={CompletedExercisesScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </ExerciseProvider>
  );
}
