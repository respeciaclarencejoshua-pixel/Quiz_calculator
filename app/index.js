import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  Alert,
  ScrollView,
} from "react-native";
import { STRINGS } from "../constants/strings";


export default function BMIScreen() {
  // VARIABLES
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [gender, setGender] = useState("");
  const [result, setResult] = useState("");

  const calculateBMI = () => {
    // Parse String to Number
    const weightValue = parseFloat(weight);
    const heightValue = parseFloat(height);

    if (!weightValue || !heightValue) {
      Alert.alert("Invalid Input", "Please enter valid numbers.");
      return;
    }

    if (!gender) {
      Alert.alert("Select Gender", "Please choose a gender.");
      return;
    }

    // BMI Formula
    const bmi = weightValue / (heightValue * heightValue);

    // Decimal formatting (2 decimal places)
    const formattedBMI = bmi.toFixed(2);

    let category = "";

    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 24.9) category = "Normal";
    else if (bmi < 29.9) category = "Overweight";
    else category = "Obese";

    // setText equivalent
    setResult(
      `${STRINGS.resultLabel} ${formattedBMI}\nCategory: ${category}\nGender: ${gender}`
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{STRINGS.title}</Text>

      {/* Weight Input */}
      <Text style={styles.label}>{STRINGS.weightLabel}</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
        placeholder="e.g. 65"
      />

      {/* Height Input */}
      <Text style={styles.label}>{STRINGS.heightLabel}</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={height}
        onChangeText={setHeight}
        placeholder="e.g. 1.70"
      />

      {/* Custom Gender Selection (Spinner Alternative) */}
      <Text style={styles.label}>{STRINGS.genderLabel}</Text>
      <View style={styles.genderContainer}>
        <Pressable
          style={[
            styles.genderButton,
            gender === STRINGS.male && styles.selectedGender,
          ]}
          onPress={() => setGender(STRINGS.male)}
        >
          <Text
            style={[
              styles.genderText,
              gender === STRINGS.male && styles.selectedText,
            ]}
          >
            {STRINGS.male}
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.genderButton,
            gender === STRINGS.female && styles.selectedGender,
          ]}
          onPress={() => setGender(STRINGS.female)}
        >
          <Text
            style={[
              styles.genderText,
              gender === STRINGS.female && styles.selectedText,
            ]}
          >
            {STRINGS.female}
          </Text>
        </Pressable>
      </View>

      {/* Button */}
      <Pressable style={styles.button} onPress={calculateBMI}>
        <Text style={styles.buttonText}>{STRINGS.buttonText}</Text>
      </Pressable>

      {/* Result */}
      {result !== "" && <Text style={styles.result}>{result}</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    backgroundColor: "#F2F0FA",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 30,
    color: "#5B3FA4",
  },
  label: {
    fontSize: 16,
    marginTop: 15,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
    backgroundColor: "white",
  },
  genderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  genderButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: "#6C4AB6",
    borderRadius: 10,
    marginHorizontal: 5,
    alignItems: "center",
  },
  selectedGender: {
    backgroundColor: "#6C4AB6",
  },
  genderText: {
    color: "#6C4AB6",
    fontWeight: "600",
  },
  selectedText: {
    color: "white",
  },
  button: {
    marginTop: 25,
    backgroundColor: "#6C4AB6",
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  result: {
    marginTop: 30,
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
  },
});
