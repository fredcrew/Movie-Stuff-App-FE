// import React, { useState, useEffect, useCallback } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   Linking,
// } from "react-native";
// import * as ImagePicker from "expo-image-picker";
// import { styles } from "./SettingsSectionStyles";
// import { useApi } from "../../../../Functions/APIContext";
// import { backendURL } from "../../../../constants/backendURL";
// import * as SecureStore from "expo-secure-store";

// function SettingsSection({ setIsLoggedIn, setUser, setToken }) {
//   const [newFirstName, setNewFirstName] = useState("");
//   const [newLastName, setNewLastName] = useState("");
//   const [newEmailName, setNewEmailName] = useState("");
//   const [valueToChange, setValueToChange] = useState("");
//   const [oldPassword, setOldPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState(false);
//   const [password, setPassword] = useState("");

//   const { user } = useApi();
//   const router = useRouter();

//   const handleImageUpload = async () => {
//     try {
//       let result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ["images"],
//         allowsEditing: true,
//         quality: 1,
//       });

//       if (result.canceled) {
//         Alert.alert("You did not select any image.");
//         return;
//       }

//       const imageUri = result.assets[0].uri;
//       const fileName = imageUri.split("/").pop();

//       const token = await SecureStore.getItemAsync("token");

//       const res = await fetch(`${backendURL}/api/newProfPic`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           authorization: `${token}`,
//         },
//         body: JSON.stringify({ fileName }),
//       });
//       const { uploadUrl, storagePath } = await res.json();

//       const resp = await fetch(imageUri);
//       const blob = await resp.blob();
//       await fetch(uploadUrl, {
//         method: "PUT",
//         headers: { "Content-Type": "image/jpeg" },
//         body: blob,
//       });

//       // 3️⃣ Save storage path to MongoDB
//       await fetch(
//         `${backendURL}/api/manageUserImages?UserName=${user.userName}`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ ProfilePicture: storagePath }),
//         }
//       );

//       Alert.alert("Profile picture uploaded!");
//     } catch (err) {
//       Alert.alert("Upload failed");
//     }
//   };

//   const handleDefaultUpload = async () => {
//     const token = await SecureStore.getItemAsync("token");

//     const res = await fetch(`${backendURL}/api/setDefaultProfPic`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         authorization: `${token}`,
//       },
//     });

//     if (res.status === 200) {
//       Alert.alert("Success, please reload to view");
//     } else {
//       Alert.alert("Error Occured");
//     }
//   };

//   const changeUserDetails = useCallback(async () => {
//     let body = {};

//     try {
//       if (valueToChange === "FirstName" && newFirstName !== "") {
//         body = {
//           valueToChange: "FirstName",
//           newValue: newFirstName,
//         };
//       } else if (valueToChange === "LastName" && newLastName !== "") {
//         body = {
//           valueToChange: "LastName",
//           newValue: newLastName,
//         };
//       } else if (valueToChange === "Email" && newEmailName !== "") {
//         body = { valueToChange: "Email", newValue: newEmailName };
//       } else {
//         alert("Error Occured");
//       }

//       const token = await SecureStore.getItemAsync("token");

//       const response = await fetch(`${backendURL}/api/changeUserDetails`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           authorization: `${token}`,
//         },
//         body: JSON.stringify(body),
//       });

//       if (response.status === 200) {
//         Alert.alert("Success", "Successfully Changed Details");
//       } else if (response.status === 201) {
//         Alert.alert("Error", "Please enter new details");
//       } else {
//         Alert.alert("Error", "An error occurred");
//       }
//     } catch (error) {
//       alert("Error");
//     }
//   }, [valueToChange, newFirstName, newLastName, newEmailName]);

//   useEffect(() => {
//     if (valueToChange !== "") {
//       changeUserDetails();
//     }
//   }, [valueToChange, changeUserDetails]);

//   const changePassword = async () => {
//     const body = {
//       oldPassword,
//       newPassword,
//     };

//     try {
//       const token = await SecureStore.getItemAsync("token");
//       if (oldPassword !== "" && newPassword !== "") {
//         const response = await fetch(`${backendURL}/api/changePassword`, {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             authorization: `${token}`,
//           },
//           body: JSON.stringify(body),
//         });

//         if (response.status === 200) {
//           Alert.alert("Success", "Password Changed");
//         } else if (response.status === 401) {
//           Alert.alert("Error", "Wrong Password, please try again");
//         } else {
//           Alert.alert("Error", "Error Occurred, please try again later");
//         }
//       }
//     } catch (error) {
//       throw error;
//     }
//   };

//   const logOut = async () => {
//     try {
//       await SecureStore.deleteItemAsync("token");
//       setIsLoggedIn(false);
//       setUser(null);
//       setToken(null);
//     } catch (error) {
//       throw error;
//     }
//   };

//   const deleteAccount = async () => {
//     try {
//       const token = await SecureStore.getItemAsync("token");

//       const response = await fetch(`${backendURL}/api/deleteAccount`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           authorization: `${token}`,
//         },
//         body: JSON.stringify({ password }),
//       });

//       if (response.status === 200) {
//         await SecureStore.deleteItemAsync("token");
//         setIsLoggedIn(false);
//         Alert.alert("Success", "Account Successfully Deleted");
//       } else if (response.status === 400) {
//         Alert.alert("Error", "Wrong Password");
//       } else {
//         Alert.alert("Error", "Error Occurred, please try later");
//       }
//     } catch (error) {
//       throw error;
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.settingsTitle}>Settings</Text>

//       <View style={styles.formGroup}>
//         <Text style={styles.label}>Change First Name</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter your new first name"
//           placeholderTextColor="darkslategrey"
//           value={newFirstName}
//           onChangeText={setNewFirstName}
//           autoCapitalize="none"
//         />
//         <TouchableOpacity
//           style={styles.changeButton}
//           onPress={() => setValueToChange("FirstName")}
//         >
//           <Text style={styles.buttonText}>Change First Name</Text>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.formGroup}>
//         <Text style={styles.label}>Change Last Name</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter your new last name"
//           placeholderTextColor="darkslategrey"
//           value={newLastName}
//           onChangeText={setNewLastName}
//           autoCapitalize="none"
//         />
//         <TouchableOpacity
//           style={styles.changeButton}
//           onPress={() => setValueToChange("LastName")}
//         >
//           <Text style={styles.buttonText}>Change Last Name</Text>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.formGroup}>
//         <Text style={styles.label}>Change Email</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter your new email"
//           placeholderTextColor="darkslategrey"
//           value={newEmailName}
//           onChangeText={setNewEmailName}
//           keyboardType="email-address"
//           autoCapitalize="none"
//         />
//         <TouchableOpacity
//           style={styles.changeButton}
//           onPress={() => setValueToChange("Email")}
//         >
//           <Text style={styles.buttonText}>Change Email</Text>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.formGroup}>
//         <Text style={styles.label}>Change Password</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter your old password"
//           placeholderTextColor="darkslategrey"
//           value={oldPassword}
//           onChangeText={setOldPassword}
//           secureTextEntry
//         />
//         <TextInput
//           style={styles.input}
//           placeholder="Enter new password"
//           placeholderTextColor="darkslategrey"
//           value={newPassword}
//           onChangeText={setNewPassword}
//           secureTextEntry
//         />
//         <TouchableOpacity style={styles.changeButton} onPress={changePassword}>
//           <Text style={styles.buttonText}>Change Password</Text>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.formGroup}>
//         <Text style={styles.label}>Change Profile Picture</Text>
//         <TouchableOpacity
//           style={styles.changeButton}
//           onPress={handleImageUpload}
//         >
//           <Text style={styles.buttonText}>Update Profile Picture</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.changeButton}
//           onPress={() => handleDefaultUpload("ProfilePicture")}
//         >
//           <Text style={styles.buttonText}>Set to Default</Text>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.container}>
//         <Text style={styles.title}>Upload Your Letterboxd Films</Text>

//         <Text style={styles.paragraph}>
//           Head over to the{" "}
//           <Text
//             style={styles.link}
//             onPress={() => Linking.openURL("https://moviestuff.co")}
//           >
//             moviestuff website
//           </Text>{" "}
//           to upload your films.
//         </Text>
//       </View>

//       <View style={styles.bottomButtons}>
//         <TouchableOpacity
//           style={[
//             styles.deleteButton,
//             {
//               borderColor: "green",
//               borderWidth: 2,
//               backgroundColor: "rgba(100, 256, 20, 0.3)",
//             },
//           ]}
//           onPress={logOut}
//         >
//           <Text style={[styles.buttonText, styles.bottomButtonsText]}>
//             Log Out
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={[
//             styles.deleteButton,
//             { backgroundColor: "rgba(256, 100, 20, 0.3)" },
//           ]}
//           onPress={() => setConfirmPassword(true)}
//         >
//           <Text style={[styles.buttonText, styles.bottomButtonsText]}>
//             Delete Account
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={styles.policyButton}
//           onPress={() =>
//             Linking.openURL("https://www.moviestuff.co/PrivacyPolicy")
//           }
//         >
//           <Text style={[styles.buttonText, styles.bottomButtonsText]}>
//             Privacy Policy
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {confirmPassword && (
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Please Confirm Password</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="Confirm Password"
//               value={password}
//               onChangeText={setPassword}
//               secureTextEntry
//             />
//             <Text style={styles.modalText}>
//               In doing this, all your data will be deleted, and it cannot be
//               recovered.
//             </Text>
//             <View style={styles.buttonGroup}>
//               <TouchableOpacity
//                 style={styles.cancelButton}
//                 onPress={() => setConfirmPassword(false)}
//               >
//                 <Text style={styles.buttonText}>Cancel</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={styles.createButton}
//                 onPress={deleteAccount}
//               >
//                 <Text style={styles.buttonText}>Delete Account</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       )}
//     </ScrollView>
//   );
// }

// export default SettingsSection;


import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useState } from "react";
import {
  Alert,
  Linking,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { backendURL } from "../../../../constants/backendURL";
import { globalStyles } from "../../../../GlobalStyles";
import { useApi } from "../../../global/context";
import { styles } from "./SettingsSectionStyles";

export default function SettingsPage() {
  // Form States
  const [newFirstName, setNewFirstName] = useState("");
  const [newLastName, setNewLastName] = useState("");
  const [newEmailName, setNewEmailName] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Modal States
  const [confirmPassword, setConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");

  // Global Context & Navigation
  const { user, setUser, setIsLoggedIn, setToken } = useApi() || {};
  const router = useRouter();

  // ==========================================
  // Image Upload Handlers
  // ==========================================
  const handleImageUpload = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"], 
        allowsEditing: true,
        quality: 1,
      });

      if (result.canceled) {
        Alert.alert("Notice", "You did not select any image.");
        return;
      }

      const imageUri = result.assets[0].uri;

      const fileName = imageUri.split("/").pop();
      const token = await SecureStore.getItemAsync("token");

      const res = await fetch(`${backendURL}/api/newProfPic`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({ fileName }),
      });
      
      const { uploadUrl, storagePath } = await res.json();

      const resp = await fetch(imageUri);
      const blob = await resp.blob();
      
      await fetch(uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": "image/jpeg" },
        body: blob,
      });

      if (!uploadResp.ok) {
        const errorText = await uploadResp.text();
        console.log("Firebase Upload Error:", uploadResp.status, errorText);
        Alert.alert("Upload Failed", `Firebase rejected the file (Status ${uploadResp.status}). Check terminal.`);
        return; // Stops the code from saving a broken filename to MongoDB
      }

      await fetch(
        `${backendURL}/api/manageUserImages?UserName=${user.userName}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ProfilePicture: storagePath }),
        }
      );

      if (setUser) {
        setUser(prevUser => ({
          ...prevUser,
          ProfilePicture: imageUri 
        }));
      }

      Alert.alert("Success", "Profile picture uploaded!");
    } catch (err) {
      Alert.alert("Error", "Upload failed. Please try again.");
    }
  };

  const handleDefaultUpload = async () => {
    try {
      const token = await SecureStore.getItemAsync("token");
      const res = await fetch(`${backendURL}/api/setDefaultProfPic`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
      });

      if (res.status === 200) {
        Alert.alert("Success", "Default profile picture set. Please reload to view.");
      } else {
        Alert.alert("Error", "An error occurred while setting the default picture.");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to communicate with the server.");
    }
  };

  // ==========================================
  // User Detail Update Handlers
  // ==========================================
  const changeUserDetails = async (field, newValue) => {
    if (!newValue.trim()) {
      Alert.alert("Error", `Please enter a valid ${field}`);
      return;
    }

    try {
      const token = await SecureStore.getItemAsync("token");
      const response = await fetch(`${backendURL}/api/changeUserDetails`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({
          valueToChange: field,
          newValue: newValue,
        }),
      });

      if (response.status === 200) {
        Alert.alert("Success", `Successfully updated your ${field}`);
        
        // Clean up the inputs after success
        if (field === "FirstName") setNewFirstName("");
        if (field === "LastName") setNewLastName("");
        if (field === "Email") setNewEmailName("");
        
      } else if (response.status === 201) {
        Alert.alert("Error", "Please enter new details.");
      } else {
        Alert.alert("Error", "An error occurred on the server.");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to connect to the server.");
    }
  };

  const changePassword = async () => {
    if (!oldPassword || !newPassword) {
      Alert.alert("Error", "Please fill out both password fields.");
      return;
    }

    try {
      const token = await SecureStore.getItemAsync("token");
      const response = await fetch(`${backendURL}/api/changePassword`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({ oldPassword, newPassword }),
      });

      if (response.status === 200) {
        Alert.alert("Success", "Password Changed Successfully!");
        setOldPassword("");
        setNewPassword("");
      } else if (response.status === 401) {
        Alert.alert("Error", "Wrong Password, please try again.");
      } else {
        Alert.alert("Error", "Error Occurred, please try again later.");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to connect to the server.");
    }
  };

  // ==========================================
  // Account Deletion & Logout
  // ==========================================
  const logOut = async () => {
    try {
      await SecureStore.deleteItemAsync("token");
      
      // Update global context if the setters exist
      if (setIsLoggedIn) setIsLoggedIn(false);
      if (setUser) setUser(null);
      if (setToken) setToken(null);
      
      // Route out
      router.replace("/login");
    } catch (error) {
      Alert.alert("Error", "Failed to log out properly.");
    }
  };

  const deleteAccount = async () => {
    if (!password) {
      Alert.alert("Error", "Please enter your password to confirm deletion.");
      return;
    }

    try {
      const token = await SecureStore.getItemAsync("token");
      const response = await fetch(`${backendURL}/api/deleteAccount`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({ password }),
      });

      if (response.status === 200) {
        await SecureStore.deleteItemAsync("token");
        if (setIsLoggedIn) setIsLoggedIn(false);
        if (setUser) setUser(null);
        if (setToken) setToken(null);
        
        Alert.alert("Success", "Account Successfully Deleted");
        router.replace("/login");
      } else if (response.status === 400) {
        Alert.alert("Error", "Wrong Password.");
      } else {
        Alert.alert("Error", "Error Occurred, please try again later.");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to connect to the server.");
    }
  };

  return (
    <ScrollView 
      style={{ flex: 1, backgroundColor: globalStyles.mainBackground }} 
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Refactored Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={styles.settingsTitle}>Settings</Text>
      </View>

      {/* Card 1: Personal Details */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Personal Details</Text>
        
        <View style={styles.formGroup}>
          <Text style={styles.label}>First Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your new first name"
            placeholderTextColor="#666"
            value={newFirstName}
            onChangeText={setNewFirstName}
            autoCapitalize="words"
          />
          <TouchableOpacity
            style={styles.changeButton}
            onPress={() => changeUserDetails("FirstName", newFirstName)}
          >
            <Text style={styles.buttonText}>Update First Name</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Last Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your new last name"
            placeholderTextColor="#666"
            value={newLastName}
            onChangeText={setNewLastName}
            autoCapitalize="words"
          />
          <TouchableOpacity
            style={styles.changeButton}
            onPress={() => changeUserDetails("LastName", newLastName)}
          >
            <Text style={styles.buttonText}>Update Last Name</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your new email"
            placeholderTextColor="#666"
            value={newEmailName}
            onChangeText={setNewEmailName}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TouchableOpacity
            style={styles.changeButton}
            onPress={() => changeUserDetails("Email", newEmailName)}
          >
            <Text style={styles.buttonText}>Update Email</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Card 2: Security */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Security</Text>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Old Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your old password"
            placeholderTextColor="#666"
            value={oldPassword}
            onChangeText={setOldPassword}
            secureTextEntry
          />
          <Text style={styles.label}>New Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter new password"
            placeholderTextColor="#666"
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry
          />
          <TouchableOpacity style={styles.changeButton} onPress={changePassword}>
            <Text style={styles.buttonText}>Update Password</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Card 3: Profile Identity */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Profile Identity</Text>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Avatar</Text>
          <TouchableOpacity style={styles.changeButton} onPress={handleImageUpload}>
            <Text style={styles.buttonText}>Upload New Picture</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={handleDefaultUpload}>
            <Text style={styles.buttonText}>Revert to Default</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Letterboxd Link */}
      <View style={styles.linkContainer}>
        <Text style={styles.linkTitle}>Upload Letterboxd Films</Text>
        <Text style={styles.paragraph}>
          Head over to the <Text style={styles.link} onPress={() => Linking.openURL("https://moviestuff.co")}>moviestuff website</Text> to upload your films.
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.bottomButtons}>
        <TouchableOpacity style={styles.standardButton} onPress={logOut}>
          <Text style={styles.bottomButtonsText}>Log Out</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.standardButton} onPress={() => Linking.openURL("https://www.moviestuff.co/PrivacyPolicy")}>
          <Text style={styles.bottomButtonsText}>Privacy Policy</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={() => setConfirmPassword(true)}>
          <Text style={styles.deleteButtonText}>Delete Account</Text>
        </TouchableOpacity>
      </View>

      {/* Deletion Modal */}
      {/* Deletion Modal */}
      <Modal
        visible={confirmPassword}
        transparent={true}
        animationType="fade"
        onRequestClose={() => {
          setConfirmPassword(false);
          setPassword("");
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirm Deletion</Text>
            <Text style={styles.label}>Enter Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Required to delete account"
              placeholderTextColor="#666"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <Text style={styles.modalText}>
              This action is permanent and all your data will be unrecoverable.
            </Text>
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setConfirmPassword(false);
                  setPassword("");
                }}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmDeleteButton}
                onPress={deleteAccount}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}