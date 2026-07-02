import { StatusBar } from "expo-status-bar";
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const detailers = [
  { name: "Kyiv Auto Spa", rating: "4.9", nextSlot: "Сьогодні 16:30" },
  { name: "Gloss Garage", rating: "4.8", nextSlot: "Завтра 10:00" }
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.kicker}>Airwash MVP</Text>
          <Text style={styles.title}>Бронювання детейлінгу</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Локація</Text>
          <TextInput placeholder="Київ, Оболонь" style={styles.input} />
          <Text style={styles.label}>Послуга</Text>
          <TextInput placeholder="Глибока чистка салону" style={styles.input} />
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Знайти детейлерів</Text>
          </TouchableOpacity>
        </View>

        {detailers.map((detailer) => (
          <View key={detailer.name} style={styles.card}>
            <Text style={styles.cardTitle}>{detailer.name}</Text>
            <Text style={styles.cardText}>Рейтинг {detailer.rating}</Text>
            <Text style={styles.slotText}>Найближчий слот: {detailer.nextSlot}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#f8fafc",
    flex: 1
  },
  container: {
    gap: 16,
    padding: 20
  },
  header: {
    borderBottomColor: "#e2e8f0",
    borderBottomWidth: 1,
    paddingBottom: 16
  },
  kicker: {
    color: "#047857",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0,
    textTransform: "uppercase"
  },
  title: {
    color: "#020617",
    fontSize: 30,
    fontWeight: "700",
    marginTop: 4
  },
  form: {
    backgroundColor: "#ffffff",
    borderColor: "#e2e8f0",
    borderRadius: 8,
    borderWidth: 1,
    gap: 10,
    padding: 16
  },
  label: {
    color: "#0f172a",
    fontSize: 14,
    fontWeight: "600"
  },
  input: {
    borderColor: "#cbd5e1",
    borderRadius: 6,
    borderWidth: 1,
    height: 44,
    paddingHorizontal: 12
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: "#047857",
    borderRadius: 6,
    height: 44,
    justifyContent: "center",
    marginTop: 6
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700"
  },
  card: {
    backgroundColor: "#ffffff",
    borderColor: "#e2e8f0",
    borderRadius: 8,
    borderWidth: 1,
    padding: 16
  },
  cardTitle: {
    color: "#020617",
    fontSize: 18,
    fontWeight: "700"
  },
  cardText: {
    color: "#475569",
    marginTop: 4
  },
  slotText: {
    color: "#047857",
    fontWeight: "700",
    marginTop: 10
  }
});

