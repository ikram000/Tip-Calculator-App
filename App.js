import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { LinearGradient } from "expo-linear-gradient";
import { 
  Calculator, 
  Users, 
  CircleDollarSign, 
  Receipt,
  RotateCcw,
  ArrowRight
} from "lucide-react-native";
import { 
  useFonts, 
  Outfit_400Regular, 
  Outfit_600SemiBold, 
  Outfit_700Bold 
} from "@expo-google-fonts/outfit";
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

const { width } = Dimensions.get("window");

const App = () => {
  const [fontsLoaded] = useFonts({
    Outfit_400Regular,
    Outfit_600SemiBold,
    Outfit_700Bold,
  });

  const [billAmount, setBillAmount] = useState("");
  const [tipPercentage, setTipPercentage] = useState(15);
  const [people, setPeople] = useState(1);
  const [totalAmount, setTotalAmount] = useState(0);
  const [amountPerPerson, setAmountPerPerson] = useState(0);
  const [tipValue, setTipValue] = useState(0);

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  const calculateTotal = () => {
    const bill = parseFloat(billAmount);
    if (isNaN(bill) || bill <= 0) {
      return;
    }

    const tipAmount = (bill * tipPercentage) / 100;
    const total = bill + tipAmount;
    const perPerson = total / people;

    setTipValue(tipAmount.toFixed(2));
    setTotalAmount(total.toFixed(2));
    setAmountPerPerson(perPerson.toFixed(2));
  };

  const reset = () => {
    setBillAmount("");
    setTipPercentage(15);
    setPeople(1);
    setTotalAmount(0);
    setAmountPerPerson(0);
    setTipValue(0);
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <LinearGradient
      colors={["#4F46E5", "#7C3AED", "#C026D3"]}
      style={styles.gradient}
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.iconContainer}>
                <Calculator color="#fff" size={32} />
              </View>
              <Text style={styles.heading}>Tip Master</Text>
              <Text style={styles.subHeading}>Split bills effortlessly</Text>
            </View>

            {/* Input Section */}
            <View style={styles.card}>
              <View style={styles.inputGroup}>
                <View style={styles.labelRow}>
                  <Receipt color="#6366F1" size={18} />
                  <Text style={styles.label}>Bill Amount</Text>
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.currencyPrefix}>$</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="0.00"
                    placeholderTextColor="#94A3B8"
                    keyboardType="decimal-pad"
                    value={billAmount}
                    onChangeText={(text) => setBillAmount(text)}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.labelRow}>
                  <CircleDollarSign color="#6366F1" size={18} />
                  <Text style={styles.label}>Tip Percentage</Text>
                  <Text style={styles.tipValueDisplay}>{tipPercentage}%</Text>
                </View>
                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={tipPercentage}
                    style={styles.picker}
                    onValueChange={(itemValue) => setTipPercentage(itemValue)}
                    dropdownIconColor="#6366F1"
                  >
                    <Picker.Item label="5%" value={5} />
                    <Picker.Item label="10%" value={10} />
                    <Picker.Item label="15%" value={15} />
                    <Picker.Item label="18%" value={18} />
                    <Picker.Item label="20%" value={20} />
                    <Picker.Item label="25%" value={25} />
                  </Picker>
                </View>
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.labelRow}>
                  <Users color="#6366F1" size={18} />
                  <Text style={styles.label}>Number of People</Text>
                </View>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="1"
                    placeholderTextColor="#94A3B8"
                    keyboardType="number-pad"
                    value={String(people)}
                    onChangeText={(text) => setPeople(parseInt(text) || 1)}
                  />
                </View>
              </View>

              <View style={styles.buttonRow}>
                <TouchableOpacity 
                  style={styles.resetButton} 
                  onPress={reset}
                >
                  <RotateCcw color="#6366F1" size={20} />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.calculateButton} 
                  onPress={calculateTotal}
                >
                  <Text style={styles.buttonText}>Calculate</Text>
                  <ArrowRight color="#fff" size={20} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Results Section */}
            {totalAmount > 0 && (
              <View style={styles.resultCard}>
                <View style={styles.resultItem}>
                  <Text style={styles.resultLabel}>Total Tip</Text>
                  <Text style={styles.resultValue}>${tipValue}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.resultItem}>
                  <Text style={styles.resultLabel}>Total Bill</Text>
                  <Text style={styles.resultValue}>${totalAmount}</Text>
                </View>
                <View style={[styles.resultItem, styles.perPersonItem]}>
                  <View>
                    <Text style={[styles.resultLabel, styles.perPersonLabel]}>Per Person</Text>
                    <Text style={styles.perPersonSub}>Including tax & tip</Text>
                  </View>
                  <Text style={styles.perPersonValue}>${amountPerPerson}</Text>
                </View>
              </View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
    marginTop: 20,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  heading: {
    fontSize: 32,
    fontFamily: "Outfit_700Bold",
    color: "#fff",
    letterSpacing: -0.5,
  },
  subHeading: {
    fontSize: 16,
    fontFamily: "Outfit_400Regular",
    color: "rgba(255, 255, 255, 0.8)",
    marginTop: 4,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  inputGroup: {
    marginBottom: 20,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontFamily: "Outfit_600SemiBold",
    color: "#64748B",
    marginLeft: 8,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  tipValueDisplay: {
    marginLeft: "auto",
    fontSize: 14,
    fontFamily: "Outfit_700Bold",
    color: "#6366F1",
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    height: 56,
    paddingHorizontal: 16,
  },
  currencyPrefix: {
    fontSize: 20,
    fontFamily: "Outfit_600SemiBold",
    color: "#6366F1",
    marginRight: 4,
  },
  input: {
    flex: 1,
    fontSize: 18,
    fontFamily: "Outfit_600SemiBold",
    color: "#1E293B",
  },
  pickerContainer: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    overflow: "hidden",
  },
  picker: {
    height: 56,
    width: "100%",
    backgroundColor: "transparent",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  calculateButton: {
    flex: 1,
    height: 56,
    backgroundColor: "#6366F1",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  resetButton: {
    width: 56,
    height: 56,
    backgroundColor: "#EEF2FF",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontFamily: "Outfit_700Bold",
  },
  resultCard: {
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 24,
    padding: 24,
    marginTop: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  resultItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  resultLabel: {
    fontSize: 16,
    fontFamily: "Outfit_400Regular",
    color: "rgba(255, 255, 255, 0.9)",
  },
  resultValue: {
    fontSize: 20,
    fontFamily: "Outfit_700Bold",
    color: "#fff",
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    marginBottom: 16,
  },
  perPersonItem: {
    marginTop: 8,
    marginBottom: 0,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    padding: 16,
    borderRadius: 16,
  },
  perPersonLabel: {
    fontFamily: "Outfit_700Bold",
    fontSize: 18,
  },
  perPersonSub: {
    fontSize: 12,
    fontFamily: "Outfit_400Regular",
    color: "rgba(255, 255, 255, 0.7)",
  },
  perPersonValue: {
    fontSize: 28,
    fontFamily: "Outfit_700Bold",
    color: "#fff",
  },
});

export default App;
