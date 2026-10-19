import { Image, StyleSheet, Text, View } from "react-native";

const DEFAULT_HEIGHT = 70;

function ProfilePicture({ user, fontSize = 40, HEIGHT = DEFAULT_HEIGHT }) {
  if (!user) return null; // Prevents rendering an empty box

  // Cleaner way to safely grab initials
  const getInitials = () => {
    const first = user.firstName ? user.firstName.charAt(0) : "";
    const last = user.lastName ? user.lastName.charAt(0) : "";
    return (first + last).toUpperCase();
  };

  return (
    <View style={[styles.backgroundDiv, { width: HEIGHT, height: HEIGHT, borderRadius: HEIGHT / 2 }]}>
      {user.ProfilePicture ? (
        <Image 
          source={{ uri: user.ProfilePicture }} 
          style={[styles.profPic, { borderRadius: HEIGHT / 2 }]} 
        />
      ) : (
        <Text style={[styles.initials, { fontSize }]}>
          {getInitials()}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  backgroundDiv: {
    backgroundColor: "#E63946", // A slightly more modern, vibrant crimson
    borderWidth: 1,
    borderColor: "#2f2f35",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden", // Ensures nothing spills outside the border
  },
  initials: {
    color: "white",
    fontWeight: "600",
  },
  profPic: {
    width: "100%",
    height: "100%",
  },
});

export default ProfilePicture;