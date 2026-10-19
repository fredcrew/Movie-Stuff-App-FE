import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";

function ToggleSwitch({ toggled, onToggle }) {
  return (
    <TouchableOpacity
      style={[styles.toggleButton, toggled && styles.toggled]}
      onPress={() => onToggle(!toggled)}
      activeOpacity={0.7}
    >
      <View style={[styles.thumb, toggled && styles.thumbToggled]} />
    </TouchableOpacity>
  );
}

export default ToggleSwitch;

const styles = StyleSheet.create({
  toggleButton: {
    width: 54,
    height: 27,
    padding: 3,
    backgroundColor: "#b7b9ba",
    borderRadius: 20,
    justifyContent: "center",
    position: "relative",
  },
  thumb: {
    width: 21,
    height: 21,
    borderRadius: 10.5,
    backgroundColor: "white",
    position: "absolute",
    left: 3,
    top: 3,
    transitionDuration: "0.3s",
  },
  toggled: {
    backgroundColor: "lightgreen",
  },
  thumbToggled: {
    left: 30,
  },
});
