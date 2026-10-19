import Checkbox from "expo-checkbox";
import * as Device from "expo-device";
import * as ImagePicker from "expo-image-picker";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Image,
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

// Expo Router Hook!
import { useRouter } from "expo-router";

// ⚠️ IMPORTANT: You will need to double-check these import paths
// based on where you moved your styles and functions in the new folder structure!
import styles from "../components/styles/loginPage";
import TermsAndConditions from "../components/termsCond";
import { backendURL } from "../constants/backendURL";
import { registerForPushNotificationsAsync } from "../functions/pushNotReg";

export default function Login() {
  const router = useRouter(); // Initialize the router

  const [logInFormData, setLogInFormData] = useState({
    UserName: "",
    Password: "",
  });
  const [section, setSection] = useState("login");
  const [signUpFormData, setSignUpFormData] = useState({
    FirstName: "",
    LastName: "",
    Email: "",
    UserName: "",
    Password: "",
    RepeatPassword: "",
  });
  const [showingCreateProfile, setShowingCreateProfile] = useState(false);
  const [imageUri, setImageUri] = useState(null);
  const [filename, setFileName] = useState("");
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [isChecked, setChecked] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      const image = result.assets[0].uri;
      setImageUri(image);
      const fileName = image.split("/").pop();
      setFileName(fileName);
    }
  };

  const handleLogInSubmit = async () => {
    if (!logInFormData.Password || !logInFormData.UserName) {
      Alert.alert("Please fill out both fields");
      return;
    }

    const token = await registerForPushNotificationsAsync();

    const logInFormDataWithToken = {
      ...logInFormData,
      Pushtoken: token || null,
      deviceName: Device.modelName,
    };

    try {
      const response = await fetch(`${backendURL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(logInFormDataWithToken),
      });


      const data = await response.json();
      

      if (response.status === 200) {
        // Save the token
        await SecureStore.setItemAsync("token", data.token);

        // 🚀 THE NEW ROUTER WAY: Push them into the app!
        router.replace("/(tabs)");
      } else if (response.status === 401) {
        Alert.alert("Incorrect Details, please try again");
      } else {
        Alert.alert("An error occurred, please try again");
      }
    } catch (error) {
      Alert.alert("An error occurred, please try again");
    }
  };

  const handleSignUpSubmit = async () => {
    if (signUpFormData.Password !== signUpFormData.RepeatPassword) {
      Alert.alert("Passswords need to match");
      return;
    }

    if (
      !signUpFormData.Password ||
      !signUpFormData.RepeatPassword ||
      !signUpFormData.UserName ||
      !signUpFormData.FirstName ||
      !signUpFormData.LastName ||
      !signUpFormData.Email
    ) {
      Alert.alert("Please fill out all fields");
      return;
    }

    try {
      const response = await fetch(`${backendURL}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signUpFormData),
      });

      if (response.ok) {
        setShowingCreateProfile(true);
        Alert.alert("Success! Now lets choose a profile picture.");
      } else if (response.status === 409) {
        Alert.alert("Email already in use. Please use a different email");
      } else if (response.status === 400) {
        Alert.alert("Username already exists. Please use a different username");
      } else {
        Alert.alert("An error occurred during sign-up");
      }
    } catch (error) {
      Alert.alert("An error occurred during sign-up");
      return;
    }
  };

  const handleSignUpChange = (name, value) => {
    setSignUpFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleLoginChange = (name, value) => {
    setLogInFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmitProfile = async () => {
    if (!imageUri) {
      Alert.alert("Success! Please Login");
      setSection("login");
      return;
    }

    try {
      const res = await fetch(`${backendURL}/api/newProfPic`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fileName: filename,
          UserName: signUpFormData.UserName,
        }),
      });

      const { uploadUrl, storagePath } = await res.json();

      const resp = await fetch(imageUri);
      const blob = await resp.blob();
      await fetch(uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": "image/jpeg" },
        body: blob,
      });
      const response = await fetch(
        `${backendURL}/api/manageUserImages?UserName=${signUpFormData.UserName}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ProfilePicture: storagePath }),
        },
      );

      if (response.status === 200) {
        Alert.alert("Success! Please Login");
        setSection("login");
      }
    } catch (error) {
      Alert.alert("Upload failed");
    }
  };

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () =>
      setKeyboardVisible(true),
    );
    const hideSub = Keyboard.addListener("keyboardDidHide", () =>
      setKeyboardVisible(false),
    );

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <ImageBackground
        source={{
          uri: "https://image.tmdb.org/t/p/original/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
        }}
        style={styles.backgroundImage}
        resizeMode="cover"
        blurRadius={100}
      >
        <View style={styles.overlay} pointerEvents="none" />
        <View style={styles.container}>
          {section === "login" ? (
            <View style={styles.section}>
              <Text style={styles.windowHeader}>
                Welcome Back to Movie Stuff
              </Text>
              <View style={styles.logInWindow}>
                <TextInput
                  placeholder="Username"
                  value={logInFormData.UserName}
                  onChangeText={(text) => handleLoginChange("UserName", text)}
                  style={styles.inputField}
                  autoCapitalize="none"
                />
                <TextInput
                  placeholder="Password"
                  secureTextEntry
                  value={logInFormData.Password}
                  onChangeText={(text) => handleLoginChange("Password", text)}
                  style={styles.inputField}
                />
                <TouchableOpacity
                  style={styles.button}
                  onPress={handleLogInSubmit}
                >
                  <Text style={styles.buttonText}>Log In</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setSection("signup")}>
                  <Text style={styles.switchText}>
                    Don't have an account? Sign Up
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.guestButton}
                onPress={() => router.replace("/(tabs)")} // 🚀 Send guests directly to tabs
              >
                <Text style={styles.guestText}>Continue as Guest</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.signUpMain}>
              {!showingCreateProfile && (
                <KeyboardAvoidingView
                  style={{ flex: 1 }}
                  behavior={Platform.OS === "ios" ? "padding" : "height"}
                >
                  <ScrollView
                    contentContainerStyle={{
                      flexGrow: 1,
                      justifyContent: "center",
                    }}
                    keyboardShouldPersistTaps="handled"
                    scrollEnabled={keyboardVisible}
                  >
                    <View style={styles.section}>
                      <Text style={styles.windowHeader}>
                        Welcome to Movie Stuff
                      </Text>
                      <TextInput
                        placeholder="First Name"
                        value={signUpFormData.FirstName}
                        onChangeText={(text) =>
                          handleSignUpChange("FirstName", text)
                        }
                        style={styles.inputField}
                      />
                      <TextInput
                        placeholder="Last Name"
                        value={signUpFormData.LastName}
                        onChangeText={(text) =>
                          handleSignUpChange("LastName", text)
                        }
                        style={styles.inputField}
                      />
                      <TextInput
                        placeholder="Email"
                        value={signUpFormData.Email}
                        onChangeText={(text) =>
                          handleSignUpChange("Email", text)
                        }
                        style={styles.inputField}
                        keyboardType="email-address"
                        autoCapitalize="none"
                      />
                      <TextInput
                        placeholder="Username"
                        value={signUpFormData.UserName}
                        onChangeText={(text) =>
                          handleSignUpChange("UserName", text)
                        }
                        style={styles.inputField}
                        autoCapitalize="none"
                      />
                      <TextInput
                        placeholder="Create Password"
                        secureTextEntry
                        value={signUpFormData.Password}
                        onChangeText={(text) =>
                          handleSignUpChange("Password", text)
                        }
                        style={styles.inputField}
                        textContentType="oneTimeCode"
                      />
                      <TextInput
                        placeholder="Repeat Password"
                        secureTextEntry
                        value={signUpFormData.RepeatPassword}
                        onChangeText={(text) =>
                          handleSignUpChange("RepeatPassword", text)
                        }
                        style={styles.inputField}
                        textContentType="oneTimeCode"
                      />
                      <View style={styles.checkBoxContainer}>
                        <Checkbox
                          value={isChecked}
                          onValueChange={setChecked}
                          color={isChecked ? "#0A84FF" : undefined}
                        />
                        <Pressable
                          onPress={() => {
                            setIsModalOpen(true);
                          }}
                          style={styles.labelContainer}
                        >
                          <Text style={styles.label}>
                            I agree to the{" "}
                            <Text style={styles.link}>
                              Terms and Conditions
                            </Text>
                          </Text>
                        </Pressable>
                      </View>
                      <TouchableOpacity
                        style={styles.button}
                        onPress={handleSignUpSubmit}
                        disabled={!isChecked}
                      >
                        <Text style={styles.buttonText}>Create Account</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => setSection("login")}>
                        <Text style={styles.switchText}>
                          Already have an account? Log In
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </ScrollView>
                </KeyboardAvoidingView>
              )}

              {isModalOpen && (
                <Modal
                  visible={isModalOpen}
                  transparent
                  animationType="slide"
                  onRequestClose={() => setIsModalOpen(false)}
                >
                  <View style={styles.modalOverlayActive}>
                    <View style={styles.modalContent}>
                      <ScrollView contentContainerStyle={styles.scrollContent}>
                        <TermsAndConditions />
                      </ScrollView>
                      <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => setIsModalOpen(false)}
                      >
                        <Text style={styles.closeButtonText}>Close</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </Modal>
              )}

              {showingCreateProfile && (
                <View style={styles.profilePicUpload}>
                  <Text style={styles.windowHeader}>
                    Upload Profile Picture
                  </Text>
                  {imageUri && (
                    <Image
                      source={{ uri: imageUri }}
                      style={styles.profilePicImage}
                    />
                  )}
                  <View style={styles.placeholder}>
                    <Button title="Select Image" onPress={selectImage} />
                  </View>
                  <Button title="Upload Image" onPress={handleSubmitProfile} />
                </View>
              )}
            </View>
          )}
        </View>
      </ImageBackground>
    </TouchableWithoutFeedback>
  );
}
