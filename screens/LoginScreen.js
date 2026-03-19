import { Ionicons } from "@expo/vector-icons";
import { useContext, useState } from "react";
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function LoginScreen() {
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      setError("Vui lòng điền đầy đủ thông tin");
      return;
    }
    setError("");
    login(email);
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Đăng Nhập</Text>
        <Text style={styles.subtitle}>
          Chào mừng bạn quay trở lại!
        </Text>
      </View>

      {/* FORM */}
      <View style={styles.form}>
        {/* EMAIL */}
        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Nhập email của bạn"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        {/* PASSWORD */}
        <Text style={styles.label}>Mật khẩu</Text>
        <View style={styles.passwordBox}>
          <TextInput
            placeholder="Nhập mật khẩu"
            secureTextEntry={!showPass}
            style={{ flex: 1 }}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPass(!showPass)}>
            <Ionicons
              name={showPass ? "eye-off" : "eye"}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
        </View>

        {/* ERROR */}
        {error ? <Text style={styles.error}>{error}</Text> : null}

        {/* FORGOT */}
        <Text style={styles.forgot}>Quên mật khẩu?</Text>

        {/* BUTTON */}
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Đăng Nhập</Text>
        </TouchableOpacity>

        {/* REGISTER */}
        <Text style={styles.register}>
          Chưa có tài khoản?{" "}
          <Text style={styles.registerLink}>Đăng ký ngay</Text>
        </Text>

        {/* DIVIDER */}
        <View style={styles.dividerBox}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>hoặc</Text>
          <View style={styles.line} />
        </View>

        {/* SOCIAL LOGIN */}
        <View style={styles.socialRow}>
          <View style={styles.socialBtn}>
            <Image
              source={require("../assets/google.png")}
              style={styles.icon}
            />
            <Text>Google</Text>
          </View>

          <View style={styles.socialBtn}>
            <Image
              source={require("../assets/facebook.png")}
              style={styles.icon}
            />
            <Text>Facebook</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

//////////////// STYLE //////////////////

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eee",
  },

  header: {
    backgroundColor: "#EDE7B7",
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: "center",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#333",
  },

  subtitle: {
    marginTop: 10,
    color: "#666",
  },

  form: {
    marginTop: 20,
    paddingHorizontal: 20,
  },

  label: {
    marginBottom: 5,
    color: "#333",
  },

  input: {
    backgroundColor: "#F1F1F1",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },

  passwordBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F1F1",
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 10,
  },

  error: {
    color: "red",
    marginBottom: 10,
  },

  forgot: {
    color: "#4A4DFF",
    textAlign: "right",
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#4A4DFF",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  register: {
    textAlign: "center",
    marginTop: 15,
    color: "#555",
  },

  registerLink: {
    color: "#4A4DFF",
    fontWeight: "bold",
  },

  dividerBox: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#ccc",
  },

  dividerText: {
    marginHorizontal: 10,
    color: "#999",
  },

  socialRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  socialBtn: {
    backgroundColor: "#F1F1F1",
    padding: 15,
    borderRadius: 15,
    width: "48%",
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },

  icon: {
    width: 20,
    height: 20,
  },
});