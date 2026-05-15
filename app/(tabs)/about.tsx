import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function AboutScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
    >
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
        }}
        style={styles.image}
      />

      <Text style={styles.title}>
        About Digital School
      </Text>

      <Text style={styles.description}>
        Digital School is an international school of
        programming for children and beginners from
        7 to 18 years old.
      </Text>

      <Text style={styles.text}>
        Students learn:
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>
          • Web Development
        </Text>

        <Text style={styles.cardText}>
          • Game Development
        </Text>

        <Text style={styles.cardText}>
          • Mobile Applications
        </Text>

        <Text style={styles.cardText}>
          • Artificial Intelligence
        </Text>

        <Text style={styles.cardText}>
          • Programming Logic
        </Text>
      </View>

      <Text style={styles.footer}>
        IMPROVISE • CODE • OVERCOME
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f4f7fb",
    alignItems: "center",
    padding: 20,
    paddingBottom: 60,
  },

  image: {
    width: 320,
    height: 220,
    borderRadius: 20,
    marginTop: 20,
    marginBottom: 30,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 15,
    textAlign: "center",
  },

  description: {
    textAlign: "center",
    fontSize: 16,
    color: "#6b7280",
    lineHeight: 24,
    marginBottom: 30,
  },

  text: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#111827",
  },

  card: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: 20,
    padding: 25,
    gap: 15,
    elevation: 3,
  },

  cardText: {
    fontSize: 18,
    color: "#374151",
  },

  footer: {
    marginTop: 40,
    fontSize: 18,
    fontWeight: "bold",
    color: "#ff6b57",
  },
});