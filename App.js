import React, { useState, useRef, useEffect } from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Animated 
} from "react-native";
import { jokes } from "./src/data/jokes";

export default function App() {

  const [joke, setJoke] = useState(jokes[0]);
  const [darkMode, setDarkMode] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const emojis = ["😂", "🤣", "😆", "😹", "😜", "😝", "🤪"];
  const [emoji, setEmoji] = useState("😂");

  const fadeIn = () => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  const getRandomJoke = () => {
    const randomIndex = Math.floor(Math.random() * jokes.length);
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

    setJoke(jokes[randomIndex]);
    setEmoji(randomEmoji);
    fadeIn(); 
  };

  useEffect(() => {
    fadeIn();
  }, []);

  const theme = darkMode ? styles.dark : styles.light;

  return (
    <View style={[styles.container, theme.background]}>
      <Text style={[styles.header, theme.header]}>
        Dad Jokes {emoji}
      </Text>

      {/* Jokes*/}
      <Animated.View style={[styles.jokeCard, theme.card, { opacity: fadeAnim }]}>
        <Text style={[styles.jokeText, theme.text]}>
          {joke}
        </Text>
      </Animated.View>

      {/* New Joke */}
      <TouchableOpacity 
        style={[styles.button, theme.button]} 
        onPress={getRandomJoke}
      >
        <Text style={styles.buttonText}>New Joke</Text>
      </TouchableOpacity>

      {/* Toggle Button */}
      <TouchableOpacity 
        style={[styles.topToggle, theme.toggle]} 
        onPress={() => setDarkMode(!darkMode)}
      >
        <Text style={styles.toggleText}>
          {darkMode ? "☀️" : "🌙"}
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },

  header: {
    fontSize: 32,
    fontWeight: "900",
    marginBottom: 25,
  },

  jokeCard: {
    padding: 25,
    borderRadius: 16,
    marginBottom: 30,
    width: "90%",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 }
  },

  jokeText: {
    fontSize: 20,
    textAlign: "center",
    lineHeight: 28,
  },

  button: {
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginBottom: 20,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  toggle: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },

  toggleText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  topToggle: {
    position: "absolute",
    top: 60,     
    right: 30,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 50,
    elevation: 3
  },


  /* LIGHT MODE */
  light: {
    background: { backgroundColor: "#FFF8E1" },
    header: { color: "#E65100" },
    card: { backgroundColor: "white" },
    text: { color: "#333" },
    button: { backgroundColor: "#FF9800" },
    toggle: { backgroundColor: "#FFE0B2" }
  },

  /* DARK MODE */
  dark: {
    background: { backgroundColor: "#1E1E1E" },
    header: { color: "#FFCC80" },
    card: { backgroundColor: "#333" },
    text: { color: "#EEE" },
    button: { backgroundColor: "#FB8C00" },
    toggle: { backgroundColor: "#424242" }
  }
});
