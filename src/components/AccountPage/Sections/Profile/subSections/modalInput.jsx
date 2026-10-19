import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import styles from "./modalInputStyles";

const ModalInput = ({
  isOpen,
  onClose,
  onConfirm,
  setCombineValue,
  combineValue,
}) => {
  useEffect(() => {
    if (isOpen) setCombineValue("");
  }, [isOpen]);

  const handleConfirm = () => {
    if (combineValue.trim()) {
      onConfirm(combineValue.trim());
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isOpen}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.backdrop}>
          <View style={styles.modal}>
            <Text style={styles.title}>Enter a name for the combined tag</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter new tag name"
              placeholderTextColor="#999"
              value={combineValue}
              onChangeText={setCombineValue}
              // onSubmitEditing={handleConfirm}
              autoFocus
            />
            <View style={styles.buttons}>
              <TouchableOpacity onPress={onClose} style={styles.cancel}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleConfirm} style={styles.confirm}>
                <Text style={styles.buttonText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ModalInput;
