import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  Image, 
  StyleSheet } 
  from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function Home() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [dishes, setDishes] = useState([
    {
      id: "1",
      name: "Pizza",
      description: "Cheese & Tomato",
      course: "Main",
      price: "120",
      image: "https://i.pinimg.com/736x/76/ab/83/76ab8399fc3848c367486e1e77af0331.jpg",
    },
  ]);

  // Checks if AddDish sent a new dish
  useEffect(() => {
    if (params?.newDish) {
      const newDish = JSON.parse(params.newDish as string);
     
      if (!dishes.find((d) => d.id === newDish.id)) {
        setDishes((prev) => [...prev, newDish]);
      }
    }
  }, [params.newDish]);

//adds number of dishes added to menu
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu Dishes</Text>
      <Text style={styles.countText}>Total Dishes: {dishes.length}</Text>

      <FlatList
        data={dishes}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <Text style={{ fontWeight: "bold" }}>{index + 1}. {item.name}</Text>
            {item.image && <Image source={{ uri: item.image }} style={styles.dishImage} />}
            <Text>{item.description}</Text>
            <Text>{item.course}</Text>
            <Text>Price: {item.price}</Text>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => router.push("/addDish")}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>Add New Dish</Text>
      </TouchableOpacity>
    </View>
  );
}
// styling
const styles = StyleSheet.create({
  container:
   { flex: 1,
     padding: 20, 
     backgroundColor: "#bfbfbf" },
  title: 
  { fontSize: 22, 
    fontWeight: "bold", 
    textAlign: "center", 
    marginBottom: 10 },
  countText: 
  { textAlign: "center",
    marginBottom: 15 },
  card: 
  { flex: 1, 
    backgroundColor: "#fff", 
    padding: 10, margin: 5, 
    borderRadius: 10 },
  dishImage: 
  { width: "100%", 
    height: 100, 
    borderRadius: 8, 
    marginBottom: 5 },
  addBtn: 
  { backgroundColor: "green", 
    padding: 15, marginTop: 20, 
    borderRadius: 20, alignItems: "center" },
});
