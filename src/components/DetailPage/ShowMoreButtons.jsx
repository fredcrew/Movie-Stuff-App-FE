import { useRouter } from "expo-router";
import { Text, TouchableOpacity } from "react-native";
import { styles } from "./MiddleSectionStyles";

export function ShowMoreImages({ mediaId, mediaType }) {
  const router = useRouter(); // 🚀 Initialized correctly

  return (
    <TouchableOpacity
      style={styles.showMoreButton}
      onPress={() =>
        router.push({
          pathname: "/more",
          params: { 
            mediaId,
            mediaType,
            type: "Images", 
          },
        })
      }
    >
      <Text style={styles.buttonText}>Show all</Text>
    </TouchableOpacity>
  );
}

export function ShowMoreVideos({ mediaId, mediaType }) {
  const router = useRouter(); // 🚀 Added this missing line!

  return (
    <TouchableOpacity
      style={styles.showMoreButton}
      onPress={() =>
        router.push({
          pathname: "/more",
          params: { 
            mediaId,
            mediaType,
            type: "Videos", 
          },
        })
      }
    >
      <Text style={styles.buttonText}>Show all</Text>
    </TouchableOpacity>
  );
}