import * as SecureStore from "expo-secure-store";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { backendURL } from "../../../../../constants/backendURL";
import ModalInput from "./modalInput";
import styles from "./tagStylesStyles";

const imageURL = "https://image.tmdb.org/t/p/w300";

function Tags({ friendUserName, isCurrentUser }) {
  const [editMode, setEditMode] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tagData, setTagData] = useState({ userTags: [], ratedData: [] });
  const tagSectionRef = useRef(null);
  const [combineValue, setCombineValue] = useState("");

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await fetch(
          `${backendURL}/api/getTags?friendUserName=${friendUserName}`,
        );

        const data = await response.json();

        setTagData(data);
      } catch (error) {
        throw error;
      }
    };

    fetchTags();
  }, [friendUserName]);

  const toggleEditMode = () => {
    setEditMode(!editMode);
    setSelectedTags([]);
  };

  const handleTagClick = (tag) => {
    if (editMode) {
      setSelectedTags((prev) =>
        prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
      );
    } else {
      if (selectedTags.includes(tag)) {
        setSelectedTags((prev) => prev.filter((t) => t !== tag));
      } else {
        setSelectedTags([...selectedTags, tag]);
      }
    }
  };

  const deleteSelectedTags = () => {
    Alert.alert(
      "Confirm",
      "Are you sure you want to delete the selected tag(s)?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              const token = await SecureStore.getItemAsync("token");

              const response = await fetch(`${backendURL}/api/deleteTags`, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  authorization: `${token}`,
                },
                body: JSON.stringify({
                  selectedTags: selectedTags.map((t) =>
                    String(t).trim().toLowerCase(),
                  ),
                }),
              });

              const data = await response.json();

              if (response.status === 200) {
                setTagData(data);
                setSelectedTags([]);
              } else {
                Alert.alert("Error", data.error || "Failed to delete tags");
              }
            } catch (error) {
              Alert.alert("Error", "Something went wrong");
            }
          },
        },
      ],
    );
  };

  const combineSelectedTags = () => {
    setIsModalOpen(true);
  };

  const handleConfirmCombine = async () => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(`${backendURL}/api/combineTags`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({
          selectedTags,
          combinedValue: String(combineValue).toLowerCase(),
        }),
      });

      const data = await response.json();

      if (response.status === 400) {
        Alert.alert(
          "Error",
          "Combined Tag is already in use. Please choose a different value",
        );
        setSelectedTags([]);
      } else if (response.status === 200) {
        setTagData(data);
        setSelectedTags([]);
      } else {
        setSelectedTags([]);
        Alert.alert("Error", "Something went wrong, please try again.");
      }
    } catch (error) {
      throw error;
    }
    setSelectedTags([]);
    setIsModalOpen(false);
  };

  return (
    <ScrollView style={styles.container} ref={tagSectionRef}>
      <View style={styles.topBar}>
        <Text style={styles.title}>Tags</Text>

        {isCurrentUser &&
          (!editMode ? (
            <TouchableOpacity onPress={toggleEditMode}>
              <Text style={styles.editButton}>
                {selectedTags.length > 0 ? "Done" : "Edit"}
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.editToolbar}>
              <TouchableOpacity
                onPress={deleteSelectedTags}
                disabled={selectedTags.length === 0}
              >
                <Text
                  style={[
                    styles.toolbarButton,
                    selectedTags.length === 0 && styles.disabled,
                  ]}
                >
                  Delete
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={combineSelectedTags}
                disabled={selectedTags.length < 2}
              >
                <Text
                  style={[
                    styles.toolbarButton,
                    selectedTags.length < 2 && styles.disabled,
                  ]}
                >
                  Combine
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={toggleEditMode}>
                <Text style={styles.toolbarButton}>Done</Text>
              </TouchableOpacity>
            </View>
          ))}
      </View>

      <ModalInput
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmCombine}
        setCombineValue={setCombineValue}
        combineValue={combineValue}
      />

      <View style={styles.tagList}>
        {tagData?.userTags?.length > 0 ? (
          tagData.userTags.map((tag, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => handleTagClick(String(tag.toLowerCase()))}
            >
              <Text
                style={[
                  styles.tagPill,
                  selectedTags.includes(tag) && styles.selectedTag,
                ]}
              >
                {tag}
              </Text>
            </TouchableOpacity>
          ))
        ) : (
          <Text
            style={{
              color: "rgba(256, 256, 256, 0.9)",
              marginTop: -10,
              fontSize: 12,
            }}
          >
            No tags
          </Text>
        )}
      </View>

      {selectedTags.length > 0 && !editMode && (
        <View style={styles.posterSection}>
          {tagData?.ratedData
            ?.filter((movie) =>
              selectedTags.every((tag) => movie.tags.includes(tag)),
            )
            .map((movie, index) => (
              <Image
                key={index}
                source={{ uri: imageURL + movie.posterPath }}
                style={styles.poster}
              />
            ))}
        </View>
      )}
    </ScrollView>
  );
}

export default Tags;
