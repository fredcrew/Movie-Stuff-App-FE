import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  Keyboard,
} from "react-native";

export default function TagInput({
  tags,
  setReview,
  onRemove,
  tagSuggestions,
}) {
  const [input, setInputValue] = useState("");
  const [ghostText, setGhostText] = useState("");

  const updateGhost = (val) => {
    if (tagSuggestions) {
      const match = tagSuggestions.find((s) =>
        s.toLowerCase().startsWith(val.toLowerCase())
      );
      setGhostText(match && val ? match : "");
    }
  };

  const handleChangeText = (val) => {
    setInputValue(val);
    updateGhost(val);
  };

  const handleSubmit = () => {
    const value = input.trim().toLowerCase();
    if (value === "" || (tags && tags.includes(value))) return;

    setReview((prevReview) => ({
      ...prevReview,
      tags: [value, ...prevReview.tags],
    }));

    setInputValue("");
    setGhostText("");
    Keyboard.dismiss();
  };

  const handleSuggestionApply = () => {
    if (ghostText) {
      setInputValue(ghostText);
      setGhostText("");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Tags</Text>

      <View style={styles.inputWrapper}>
        {/* Ghost Text Layer */}
        <TextInput
          value={ghostText}
          editable={false}
          style={[styles.input, styles.ghostInput]}
        />

        {/* Actual Input */}
        <TextInput
          value={input}
          autoCapitalize="none"
          onChangeText={handleChangeText}
          onSubmitEditing={handleSubmit}
          style={[styles.input, styles.realInput]}
          placeholder="Start tagging..."
          placeholderTextColor="#999"
          blurOnSubmit={false}
          returnKeyType="done"
          onKeyPress={({ nativeEvent }) => {
            if (Platform.OS === "web" && nativeEvent.key === "Tab") {
              nativeEvent.preventDefault?.();
              handleSuggestionApply();
            }
          }}
        />
      </View>

      <View style={styles.tags}>
        {tags &&
          tags.map((t, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => onRemove(t)}
              style={styles.tagButton}
            >
              <Text style={styles.tagText}>{t}</Text>
            </TouchableOpacity>
          ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    alignItems: "flex-start",
    paddingTop: 0,
  },
  heading: {
    fontSize: 20,
    marginBottom: 10,
    color: "white",
  },
  inputWrapper: {
    position: "relative",
    width: 165,
    marginBottom: 15,
  },
  input: {
    fontSize: 13,
    padding: 8,
    height: 30,
    borderWidth: 1,
    borderRadius: 5,
    width: "100%",
    lineHeight: 15,
  },
  ghostInput: {
    position: "absolute",
    top: 0,
    left: 0,
    borderColor: "transparent",
    color: "#ccc",
    backgroundColor: "transparent",
    zIndex: 1,
  },
  realInput: {
    position: "relative",
    zIndex: 2,
    backgroundColor: "transparent",
    borderColor: "lightblue",
    color: "white",
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tagButton: {
    backgroundColor: "rgba(40, 40, 200, 0.3)",
    borderRadius: 5,
    paddingHorizontal: 11,
    paddingVertical: 5,
    marginRight: 5,
    marginBottom: 5,
  },
  tagText: {
    color: "white",
  },
});
