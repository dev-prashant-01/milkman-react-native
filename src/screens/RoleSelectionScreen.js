import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import { COLORS } from "../theme/colors";

export default function RoleSelectionScreen({ navigation }) {
  const roles = [
    { id: "consumer", label: "Consumer" },
    { id: "milkman", label: "Milkman" },
    { id: "producer", label: "Producer" },
  ];
  const onSelectRole = (role) => {
    console.log("Selected role:", role);
    // later: save to backend / context
    Alert.alert(
      "Profile Under Review",
      "Your profile is under review.\nPlease check login after 24 hours.",
      [
        {
          text: "OK",
          onPress: () =>
            navigation.reset({
              index: 0,
              routes: [{ name: "Login" }],
            }),
        },
      ]
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose your role</Text>

      {roles.map((role) => (
        <TouchableOpacity
          key={role.id}
          style={styles.card}
          onPress={() => onSelectRole(role.id)}
        >
          <Text style={styles.cardText}>{role.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: COLORS.BACKGROUND,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 32,
  },
  card: {
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.PRIMARY,
    marginBottom: 16,
  },
  cardText: {
    fontSize: 18,
    textAlign: "center",
    color: COLORS.PRIMARY,
    fontWeight: "500",
  },
});
