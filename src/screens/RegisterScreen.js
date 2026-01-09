import { StyleSheet, Text, TextInput, View, Image } from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import { COLORS } from "../theme/colors";
import RoleSelectionScreen from "./RoleSelectionScreen";

export default function RegisterScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/supermanlogo.png")}
        style={styles.logo}
      />
      <Text style={styles.registerTitle}>Create a new account</Text>
      <Text style={styles.registerSubTitle}>It's quick and easy</Text>
      <TextInput placeholder="Full Name" style={styles.input} />

      <TextInput placeholder="Email or Phone" style={styles.input} />

      <TextInput placeholder="Password" secureTextEntry style={styles.input} />
      <TextInput
        placeholder="Re password"
        secureTextEntry
        style={styles.input}
      />

      <PrimaryButton
        title="Continue"
        onPress={() => {
          navigation.navigate("RoleSelection");
        }}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: COLORS.BACKGROUND,
  },
  logo: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 14,
    marginBottom: 16,
  },
  registerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: COLORS.TEXT,
    marginBottom: 6,
    textAlign: "center",
  },
  registerSubTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.TEXT,
    marginBottom: 10,
    textAlign: "center",
  },
});
