import { useEffect, useState } from "react";
import {
  Image,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { fetchMovieNews } from "../../functions/newsFetch";
import styles from "./newsStyles";

function News({ title }) {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const getNews = async () => {
      const fetchedNews = await fetchMovieNews(title);
      setNews(fetchedNews);
    };

    getNews();
  }, [title]);

  return (
    <View style={styles.recentNewsSection}>
      <Text style={styles.header}>Related News</Text>
      <ScrollView horizontal style={styles.recentNewsParent}>
        {news && news.length > 0 ? (
          news.map((single, index) => (
            <TouchableOpacity
              style={styles.recentNews}
              key={index}
              onPress={() => Linking.openURL(single.url)}
            >
              <Image
                source={{ uri: single.urlToImage }}
                style={styles.newsImage}
                resizeMode="cover"
              />
              <Text style={styles.newsDescription}>{single.description}</Text>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={{ color: "grey" }}>No News found</Text>
        )}
      </ScrollView>
    </View>
  );
}

export default News;
