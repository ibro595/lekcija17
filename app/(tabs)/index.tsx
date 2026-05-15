import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
        }}
        style={styles.image}
      />

      <Text style={styles.title}>
        Digital School
      </Text>

      <Text style={styles.description}>
        School of programming for children and teenagers.
        Learn web development, game development,
        mobile apps and modern technologies.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/about")}
      >
        <Text style={styles.buttonText}>
          Learn More
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f7fb",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  image: {
    width: 300,
    height: 220,
    borderRadius: 20,
    marginBottom: 30,
  },

  title: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 15,
  },

  description: {
    textAlign: "center",
    fontSize: 16,
    color: "#6b7280",
    lineHeight: 24,
    marginBottom: 35,
    paddingHorizontal: 10,
  },

  button: {
    backgroundColor: "#ff6b57",
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 15,
  },

  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
});