import React, { useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";

export default function MemberScreen() {
  const [nama, setNama] = useState("");
  const [members, setMembers] = useState<any[]>([]);

  const tambahMember = () => {
    if (nama === "") {
      alert("Masukkan nama dulu!");
      return;
    }
    setMembers([...members, { id: Date.now().toString(), nama }]);
    setNama("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.judul}>💄 Data Member Makeup 💄</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan nama member"
        value={nama}
        onChangeText={setNama}
      />

      <Button title="Cek Nama Member Anda" onPress={tambahMember} />

      <FlatList
        data={members}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.item}>• {item.nama}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  judul: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#d63384",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  item: {
    fontSize: 16,
    marginTop: 10,
    color: "#333",
  },
});
