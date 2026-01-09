import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  TouchableOpacity,
} from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import { COLORS } from "../theme/colors";

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/supermanlogo.png")}
        style={[styles.logo]}
      ></Image>
      <Text style={styles.title}>Milkman</Text>
      <Text style={styles.subtitle}>Fresh. Trusted. Pure.</Text>

      <TextInput placeholder="Email or Phone" style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} />

      <PrimaryButton title="Login" onPress={() => {}} />
      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.registerText}>
          Not a user ?{" "}
          <Text style={styles.registerLink}>Register yourself</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
    padding: 24,
    justifyContent: "center",
  },
  logo: {
    width: 140,
    height: 140,
    resizeMode: "contain",
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    color: COLORS.TEXT,
    marginBottom: 6,
  },
  subtitle: {
    color: COLORS.MUTED,
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 14,
    marginBottom: 16,
  },
  registerText: {
    textAlign: "center",
    marginTop: 20,
    color: COLORS.TEXT,
  },
  registerLink: {
    color: COLORS.PRIMARY,
    fontWeight: "600",
  },
});
