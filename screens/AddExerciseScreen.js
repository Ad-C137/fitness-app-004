import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from "react-native";
import { ExerciseContext } from "../context/ExerciseContext";

export default function AddExerciseScreen({ navigation }) {
  const { addExercise } = useContext(ExerciseContext);

  const [name, setName] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const handleNumeric = (text) => text.replace(/[^0-9]/g, "");

  const handleSubmit = () => {
    setError("");

    if (!name.trim()) return setError("Enter exercise name.");
    if (!sets.trim() || parseInt(sets) <= 0) return setError("Invalid sets.");
    if (!reps.trim() || parseInt(reps) <= 0) return setError("Invalid reps.");
    if (weight.trim() === "") return setError("Enter weight (0 if none)");

    const data = {
      name: name.trim(),
      sets: parseInt(sets),
      reps: parseInt(reps),
      weight: parseInt(weight),
      date: new Date().toLocaleString(),
      description: '',
      image: null
    };

    addExercise(data);

    Alert.alert("Logged!", `${data.name} — ${data.sets} x ${data.reps}`);
    navigation.goBack();
  };

  return (
    <ScrollView className="flex-1 p-6 bg-gray-900">
      <Text className="text-3xl font-bold text-white mb-6">✍️ Log Exercise</Text>

      {error ? (
        <View className="bg-red-500 p-3 rounded-lg mb-4">
          <Text className="text-white font-semibold">{error}</Text>
        </View>
      ) : null}

      <TextInput
        className="bg-gray-800 text-white p-4 rounded-lg border border-gray-700 mb-5"
        placeholder="Exercise name"
        placeholderTextColor="#9CA3AF"
        onChangeText={setName}
        value={name}
      />

      <View className="flex-row justify-between mb-5">
        <TextInput
          className="bg-gray-800 text-white p-4 rounded-lg border border-gray-700 w-[30%] text-center"
          placeholder="Sets"
          placeholderTextColor="#9CA3AF"
          keyboardType="numeric"
          value={sets}
          onChangeText={(t) => setSets(handleNumeric(t))}
        />

        <TextInput
          className="bg-gray-800 text-white p-4 rounded-lg border border-gray-700 w-[30%] text-center"
          placeholder="Reps"
          placeholderTextColor="#9CA3AF"
          keyboardType="numeric"
          value={reps}
          onChangeText={(t) => setReps(handleNumeric(t))}
        />

        <TextInput
          className="bg-gray-800 text-white p-4 rounded-lg border border-gray-700 w-[30%] text-center"
          placeholder="Weight"
          placeholderTextColor="#9CA3AF"
          keyboardType="numeric"
          value={weight}
          onChangeText={(t) => setWeight(handleNumeric(t))}
        />
      </View>

      <TouchableOpacity
        onPress={handleSubmit}
        className="bg-green-600 p-4 rounded-xl items-center"
      >
        <Text className="text-white font-bold text-xl">🚀 Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
