import { Image, Text, View } from "react-native";
import { styles } from "../ProfileStyles";

const imageURL = "https://image.tmdb.org/t/p/w300";

const Collections = ({ collections }) => {
  if (!collections) return null;

  return (
    <View style={[styles.filmSection, {marginTop: 50}]}>
      <Text style={styles.title}>Collections</Text>
      {collections && collections.length > 0 ? (
        <View style={styles.recentFilms}>
          {collections.map((collection, index) => (
            <View style={styles.profileFilm} key={index}>
              <Image
                source={{ uri: imageURL + collection.poster }}
                style={styles.filmImage}
              />
            </View>
          ))}
        </View>
      ) : (
        <Text
          style={{
            color: "rgba(256, 256, 256, 0.9)",
            fontSize: 12,
            marginTop: 10,
          }}
        >
          No Completed Collections
        </Text>
      )}
    </View>
  );
};

export default Collections;
