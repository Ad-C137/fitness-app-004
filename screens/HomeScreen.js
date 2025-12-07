import React, { useContext, useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, Image, FlatList } from "react-native";
import { ExerciseContext } from "../context/ExerciseContext";
import WeightsIcon from "../assets/images/weights.png"; // placeholder

export default function HomeScreen({ navigation }) {
  const { exercises } = useContext(ExerciseContext);

  const [quote, setQuote] = useState({ text: "", author: "" });
  const [isLoading, setIsLoading] = useState(true);

  const fetchQuote = async () => {
    try {
      const mockQuotes = [
        { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
        { text: "Sweat is magic. Cover yourself in it daily.", author: "Anonymous" },
        { text: "No pain, no gain.", author: "Gym Culture" },
      ];
      await new Promise((r) => setTimeout(r, 800));
      const q = mockQuotes[Math.floor(Math.random() * mockQuotes.length)];
      setQuote(q);
    } catch (e) {
      setQuote({ text: "Keep going — you're doing great!", author: "Fitness App" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  const recent = exercises.slice(-5).reverse();

  return (
    <View className="flex-1 p-5 bg-gray-900">
      <View className="flex-row items-center mb-6">
        <Image source={WeightsIcon} className="w-11 h-11 mr-3" />
        <Text className="text-3xl font-bold text-white">Fitness Tracker</Text>
      </View>

      <View className="bg-gray-800 rounded-xl p-4 mb-5 border border-gray-700">
        {isLoading ? (
          <ActivityIndicator color="#6366F1" />
        ) : (
          <>
            <Text className="text-gray-300 italic text-lg mb-1">"{quote.text}"</Text>
            <Text className="text-indigo-400 font-semibold self-end">— {quote.author}</Text>
          </>
        )}
      </View>

      <View className="flex-row w-full justify-between mb-6">
        <TouchableOpacity
          onPress={() => navigation.navigate("AddExercise")}
          className="flex-1 p-4 mr-2 bg-indigo-600 rounded-xl items-center"
        >
          <Text className="text-white font-semibold">➕ Log Exercise</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("CompletedExercises")}
          className="flex-1 p-4 ml-2 bg-teal-600 rounded-xl items-center"
        >
          <Text className="text-white font-semibold">📝 History</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-1 bg-gray-800 rounded-xl p-4 border border-gray-700">
        <Text className="text-xl font-bold text-white mb-3">Exercises</Text>

        {recent.length === 0 ? (
          <Text className="text-gray-400">Nothing logged yet. Add your first workout!</Text>
        ) : (
          <FlatList
            data={recent}
            keyExtractor={(item, idx) => String(idx)}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => navigation.navigate('Details', { exercise: item })}
                className="p-3 bg-gray-900 rounded-lg mb-2 border border-gray-700"
              >
                <Text className="text-white font-semibold">{item.name}</Text>
                <Text className="text-gray-300 text-sm">{item.sets} × {item.reps} — {item.weight}kg</Text>
                <Text className="text-gray-400 text-xs mt-1">{item.date}</Text>
              </TouchableOpacity>
            )}
          />
        )}
      </View>
    </View>
  );
}

