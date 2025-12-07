import React, { useContext } from "react";
import { View, Text, ScrollView } from "react-native";
import { ExerciseContext } from "../context/ExerciseContext";

export default function CompletedExercisesScreen() {
  const { exercises } = useContext(ExerciseContext);

  return (
    <ScrollView className="flex-1 p-6 bg-gray-900">
      <Text className="text-3xl font-bold text-white mb-4">📚 History</Text>

      {exercises.length === 0 ? (
        <Text className="text-gray-400">No workouts logged yet.</Text>
      ) : (
        exercises.map((item, i) => (
          <View
            key={i}
            className="bg-gray-800 rounded-lg p-4 mb-3 border border-gray-700"
          >
            <Text className="text-white font-semibold text-lg">{item.name}</Text>
            <Text className="text-gray-300 text-sm">
              {item.sets} sets × {item.reps} reps — {item.weight}kg
            </Text>
            <Text className="text-gray-400 text-xs mt-1">{item.date}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}
