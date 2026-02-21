import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";

const SearchBar = () => {
  const [search, setSearch] = useState("");

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search..."
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    paddingHorizontal: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
});

export default SearchBar;