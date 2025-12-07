import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ExerciseContext = createContext();

export default function ExerciseProvider({ children }) {
  const [exercises, setExercises] = useState([]);

  useEffect(() => {
    loadExercises();
  }, []);

  const loadExercises = async () => {
    try {
      const history = await AsyncStorage.getItem("EXERCISE_HISTORY");
      if (history) setExercises(JSON.parse(history));
    } catch (e) {
      console.log("Loading error: ", e);
    }
  };

  const addExercise = async (exercise) => {
    try {
      const updated = [...exercises, exercise];
      setExercises(updated);
      await AsyncStorage.setItem("EXERCISE_HISTORY", JSON.stringify(updated));
    } catch (e) {
      console.log("Save error:", e);
    }
  };

  return (
    <ExerciseContext.Provider value={{ exercises, addExercise }}>
      {children}
    </ExerciseContext.Provider>
  );
}
