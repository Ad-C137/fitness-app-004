import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import WeightsIcon from "../assets/images/weights.png"; // placeholder

export default function DetailScreen({ route }) {
  const exercise = route?.params?.exercise;

  if (!exercise) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-900">
        <Text className="text-white">No exercise selected.</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-gray-900 p-6">
      <Image source={WeightsIcon} className="w-40 h-40 self-center mb-4" />
      <Text className="text-3xl font-bold text-white mb-2">{exercise.name}</Text>
      <Text className="text-gray-300 mb-3">{exercise.sets} sets × {exercise.reps} reps — {exercise.weight}kg</Text>
      <Text className="text-gray-400 text-sm">{exercise.description || "No description provided."}</Text>
      <Text className="text-gray-500 mt-4 text-xs">Logged: {exercise.date}</Text>
    </ScrollView>
  );
}
