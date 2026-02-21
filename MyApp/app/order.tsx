import React from "react";
import { Text, View, FlatList, StyleSheet } from "react-native";
import SearchBar from "../components/searchbar";

const Order = () => {

  const DATA = [
  { id: "1", title: "1. Order" },
  { id: "2", title: "2. Order" },
  { id: "3", title: "3. Order" },
];

  const Item = ({ title }: { title: string }) => (
    <View style={styles.card}>
      <Text style={styles.cardText}>{title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <SearchBar />
      <Text style={styles.header}>Order Screen</Text>

      <FlatList
        data={DATA}
        renderItem={({ item }) => <Item title={item.title} />}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Order;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f0f4f7",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 12,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
    elevation: 3,
  },
  cardText: {
    fontSize: 18,
  },
});