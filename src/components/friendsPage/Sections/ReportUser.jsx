import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { globalStyles } from "../../../GlobalStyles";
import { backendURL } from "../../../BackendURL";
import * as SecureStore from "expo-secure-store";

const reasons = [
  "Spam",
  "Harassment",
  "Inappropriate Content",
  "Fake Account",
  "Other",
];

export default function ReportUserModal({
  visible,
  onClose,
  onReport,
  friendUserName,
}) {
  const [selectedReason, setSelectedReason] = useState(null);
  const [customReason, setCustomReason] = useState("");
  const [blockedTitle, setBlockedTitle] = useState("Block User");

  const handleSubmit = () => {
    if (!selectedReason) return; // block empty
    if (selectedReason === "Other" && !customReason.trim()) return;

    const finalReason =
      selectedReason === "Other" ? customReason.trim() : selectedReason;

    onReport(finalReason);
    onClose();
    setSelectedReason(null);
    setCustomReason("");
  };

  const confirmBlock = () => {
    Alert.alert(
      "Confirm Block",
      `Are you sure you want to block ${friendUserName}?.`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "OK", onPress: blockFriend },
      ],
      { cancelable: true }
    );
  };

  const blockFriend = async () => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(
        `${backendURL}/api/blockFriend?friendUserName=${friendUserName}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        }
      );
      if (response.status === 200) {
        setBlockedTitle("Blocked");
      } else {
        setBlockedTitle("Error Occurred");
      }
    } catch (error) {
      setBlockedTitle("Error Occurred");
      throw error;
    }
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.5)",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <View
          style={{
            backgroundColor: "rgba(70,70,70,0.9)",
            padding: 20,
            borderRadius: 10,
            width: "85%",
          }}
        >
          <Text
            style={{
              fontSize: 18,
              marginBottom: 15,
              fontWeight: "bold",
              color: "white",
              textAlign: "center",
            }}
          >
            Report User
          </Text>

          {reasons.map((reason) => (
            <TouchableOpacity
              key={reason}
              onPress={() => setSelectedReason(reason)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <View
                style={{
                  height: 20,
                  width: 20,
                  borderRadius: 10,
                  borderWidth: 2,
                  borderColor: "#333",
                  marginRight: 10,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor:
                    selectedReason === reason ? "#333" : "transparent",
                }}
              />
              <Text style={{ color: "white" }}>{reason}</Text>
            </TouchableOpacity>
          ))}

          {selectedReason === "Other" && (
            <TextInput
              value={customReason}
              onChangeText={setCustomReason}
              placeholder="Enter your reason..."
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 5,
                padding: 10,
                marginBottom: 15,
                color: "white",
              }}
            />
          )}

          <TouchableOpacity
            onPress={handleSubmit}
            style={{
              padding: 12,
              backgroundColor:
                !selectedReason ||
                (selectedReason === "Other" && !customReason.trim())
                  ? "grey"
                  : "red",
              borderRadius: 5,
              marginBottom: 10,
            }}
            disabled={
              !selectedReason ||
              (selectedReason === "Other" && !customReason.trim())
            }
          >
            <Text style={{ color: "#fff", textAlign: "center" }}>
              Submit Report
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onClose}
            style={{
              padding: 10,
              backgroundColor: "grey",
              borderRadius: 5,
            }}
          >
            <Text style={{ color: "#fff", textAlign: "center" }}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              padding: 12,
              backgroundColor: globalStyles.buttonColorOneHover,
              width: "fit-content",
              borderRadius: 5,
              margin: "auto",
              marginTop: 10,
              width: "100%",
            }}
            onPress={confirmBlock}
          >
            <Text style={{ textAlign: "center", color: "white" }}>
              {blockedTitle}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
