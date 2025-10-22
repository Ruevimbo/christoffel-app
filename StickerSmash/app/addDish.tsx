import React, { useState } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  StyleSheet, 
  Alert } 
  from "react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";

export default function AddDish() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [course, setCourse] = useState("Starter");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const handleAddDish = () => {
    if (!name || !description || !price) {
      Alert.alert("Error", "Please fill all fields!");
      return;
    }

    const newDish = {
      id: Date.now().toString(),
      name,
      description,
      course,
      price,
      image,
    };

    // Sends dish item Home screen
    router.push(`/Home?newDish=${encodeURIComponent(JSON.stringify(newDish))}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add a Dish</Text>

      <TouchableOpacity style={styles.imageBox} onPress={pickImage}>
        {image ? <Image source={{ uri: image }} style={styles.imagePreview} /> : <Text>Tap to pick an image</Text>}
      </TouchableOpacity>

      <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
      <TextInput style={[styles.input, { height: 60 }]} placeholder="Description" value={description} onChangeText={setDescription} multiline />
      <TextInput style={styles.input} placeholder="Course" value={course} onChangeText={setCourse} />
      <TextInput style={styles.input} placeholder="Price" keyboardType="numeric" value={price} onChangeText={setPrice} />

      <TouchableOpacity style={styles.addBtn} onPress={handleAddDish}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>Add to Menu</Text>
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
  { fontSize: 20, 
    fontWeight: "bold", 
    marginBottom: 15, 
    textAlign: "center" },
  imageBox: 
  { width: 150, 
    height: 120, 
    backgroundColor: "#eee", 
    alignSelf: "center", 
    justifyContent: "center", 
    alignItems: "center", marginBottom: 15, 
    borderRadius: 10 },
  imagePreview: 
  { width: "100%", 
    height: "100%", 
    borderRadius: 10 },
  input: 
  { backgroundColor: "#fff", 
    padding: 8, marginBottom: 15, 
    borderRadius: 5 },
  addBtn: 
  { backgroundColor: "green", 
    padding: 15, borderRadius: 20, 
    alignItems: "center" },
});
