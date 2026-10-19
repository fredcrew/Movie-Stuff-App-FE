import { BlurView } from "expo-blur";
import { useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Keyboard,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import styles from "./topBarStyles";

export default function TopBarFriends({
  buttonText,
  handleButtonClick,
  handleSubmit,
  handleClick,
  myFriends,
  results,
  successfulAdd,
}) {
  const [expanded, setExpanded] = useState(false);
  const widthAnim = useRef(new Animated.Value(42)).current; // Adjusted base width for a perfect circle

  const toggleSearch = () => {
    const newState = !expanded;
    setExpanded(newState);

    Animated.timing(widthAnim, {
      toValue: newState ? 180 : 42,
      duration: 250,
      useNativeDriver: false,
    }).start();

    if (!newState) Keyboard.dismiss();
  };

  return (
    <View style={{ zIndex: 200 }}>
      {/* Changed tint to dark and increased intensity for a sleeker look */}
      <BlurView intensity={60} tint="dark" style={styles.topSection}>
        <TouchableOpacity
          style={[styles.toggleButton, !expanded && styles.toggleButtonWide]}
          onPress={handleButtonClick}
          disabled={myFriends.length === 0}
          activeOpacity={0.8}
        >
          <Icon
            name="people"
            size={18}
            color="#fff"
            style={{ marginRight: 6 }}
          />
          <Text style={styles.toggleButtonText}>{buttonText}</Text>
        </TouchableOpacity>

        <Animated.View
          style={[
            styles.searchAnimated,
            { width: widthAnim },
            expanded ? styles.searchExpanded : styles.searchCollapsed,
          ]}
        >
          {expanded ? (
            <>
              <Icon
                name="search"
                size={18}
                color="lightgrey"
                style={styles.searchIconExpanded}
              />
              <TextInput
                style={styles.searchInput}
                placeholder="Add friends..."
                placeholderTextColor="lightgrey"
                onChangeText={handleSubmit}
                onSubmitEditing={(e) => handleSubmit(e.nativeEvent.text)}
                autoFocus
                returnKeyType="search"
              />
              <Pressable onPress={toggleSearch} style={styles.closeButton}>
                <Icon name="close-circle" size={20} color="lightgrey" />
              </Pressable>
            </>
          ) : (
            <Pressable onPress={toggleSearch} style={styles.iconOnlyButton}>
              <Icon name="search" size={20} color="white" />
            </Pressable>
          )}
        </Animated.View>
      </BlurView>

      {/* Dropdown styling remains functionally the same, just visually matched */}
      {expanded && results.length > 0 && (
        <BlurView intensity={60} tint="dark" style={styles.dropdown}>
          <FlatList
            data={results}
            keyExtractor={(item, index) =>
              item.id?.toString() || index.toString()
            }
            renderItem={({ item }) => (
              <View style={styles.dropdownItem}>
                <Text style={styles.dropdownText} numberOfLines={1}>
                  {item.firstName} {item.lastName} (
                  {item.UserName ? item.UserName.slice(0, 12) : ""})
                </Text>
                <TouchableOpacity
                  disabled={
                    successfulAdd && successfulAdd.includes(item.UserName)
                  }
                  onPress={() => handleClick(item)}
                  style={[
                    styles.addButton,
                    successfulAdd &&
                      successfulAdd.includes(item.UserName) &&
                      styles.addedButton,
                  ]}
                >
                  <Text style={styles.addButtonText}>
                    {successfulAdd && successfulAdd.includes(item.UserName)
                      ? "Added"
                      : "Add"}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </BlurView>
      )}
    </View>
  );
}
