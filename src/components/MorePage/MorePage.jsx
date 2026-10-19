import { useEffect, useState } from "react";
import {
  Image,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  getFilmData,
  getMovieImages,
  getVideoTrailers,
} from "../../functions/tmdbFetches";

import { WebView } from "react-native-webview";
import { styles } from "./MorePageStyles";

const img_url = "https://image.tmdb.org/t/p/w500";
const YTLink = "https://www.youtube.com/embed/";

function MorePageMain({ mediaId, mediaType, type }) {
  const [videoTrailers, setVideoTrailers] = useState([]);
  const [title, setTitle] = useState("");
  const [backdrops, setBackdrops] = useState([]);
  const [logos, setLogos] = useState([]);
  const [posters, setPosters] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImages, setCurrentImages] = useState([]);

  useEffect(() => {
    const getTrailers = async () => {
      try {
        const trailers = await getVideoTrailers(mediaId, mediaType);
        setVideoTrailers(trailers);
      } catch (error) {
        throw error;
      }
    };
    getTrailers();
  }, [mediaId, mediaType]);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await getFilmData(mediaId, mediaType);
        setTitle(data.title ? data.title : data.name);
      } catch (error) {
        throw error;
      }
    };
    getData();
  }, [mediaId, mediaType]);

  useEffect(() => {
    const getImages = async () => {
      try {
        const data = await getMovieImages(mediaId, mediaType);
        setPosters(data.posters);
        setLogos(data.logos);
        setBackdrops(data.backdrops);
      } catch (error) {
        throw error;
      }
    };
    getImages();
  }, [mediaId, mediaType]);

  const openImage = (images, index) => {
    setIsOpen(true);
    setCurrentImages(images.map((img) => img_url + img.file_path));
    setCurrentIndex(index);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex > 0 ? prevIndex - 1 : currentImages.length - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex < currentImages.length - 1 ? prevIndex + 1 : 0
    );
  };

  const exitImage = () => {
    setIsOpen(false);
  };

  return (
    <ScrollView style={[styles.container, {marginTop: 35}]}>
      {type === "videos" && (
        <>
          <Text style={styles.title}>
            {title ? `Showing Videos from ${title}` : "Showing Videos"}
          </Text>
          <View style={styles.results}>
            {Array.isArray(videoTrailers) && videoTrailers.length > 0 ? (
              videoTrailers.map((trailer) => (
                <View style={styles.result} key={trailer.key}>
                  <WebView
                    style={styles.video}
                    javaScriptEnabled={true}
                    source={{ uri: `${YTLink}${trailer.key}` }}
                  />
                </View>
              ))
            ) : (
              <View></View>
            )}
          </View>
        </>
      )}

      {type === "Images" && (
        <>
          <Text style={styles.title}>
            {title ? `Showing Images from ${title}` : "Showing Images"}
          </Text>

          <View style={styles.results}>
            <Text style={styles.subtitle}>Posters</Text>
            <View style={styles.imageGrid}>
              {Array.isArray(posters) && posters.length > 0 ? (
                posters.slice(0, 30).map((poster, index) => (
                  <TouchableOpacity
                    style={styles.result}
                    key={poster.file_path}
                    onPress={() => openImage(posters, index)}
                  >
                    <Image
                      source={{ uri: img_url + poster.file_path }}
                      style={styles.image}
                    />
                  </TouchableOpacity>
                ))
              ) : (
                <View></View>
              )}
            </View>

            <Text style={styles.subtitle}>Backdrops</Text>
            <View style={styles.imageGrid}>
              {Array.isArray(backdrops) && backdrops.length > 0 ? (
                backdrops.slice(0, 30).map((backdrop, index) => (
                  <TouchableOpacity
                    style={styles.result}
                    key={backdrop.file_path}
                    onPress={() => openImage(backdrops, index)}
                  >
                    <Image
                      source={{ uri: img_url + backdrop.file_path }}
                      style={styles.image}
                    />
                  </TouchableOpacity>
                ))
              ) : (
                <View></View>
              )}
            </View>

            <Text style={styles.subtitle}>Logos</Text>
            <View style={styles.imageGrid}>
              {Array.isArray(logos) && logos.length > 0 ? (
                logos.slice(0, 30).map((logo, index) => (
                  <TouchableOpacity
                    style={styles.result}
                    key={logo.file_path}
                    onPress={() => openImage(logos, index)}
                  >
                    <Image
                      source={{ uri: img_url + logo.file_path }}
                      style={styles.image}
                    />
                  </TouchableOpacity>
                ))
              ) : (
                <View></View>
              )}
            </View>
          </View>
        </>
      )}

      <Modal visible={isOpen} transparent={true} animationType="fade">
        <TouchableOpacity style={styles.backdrop} onPress={exitImage}>
          <View style={styles.imageInfo}>
            <Image
              source={{ uri: currentImages[currentIndex] }}
              style={styles.chosenImage}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </ScrollView>
  );
}

export default MorePageMain;
