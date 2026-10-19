import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import WebView from "react-native-webview";
import {
  getFilmData,
  getMovieImages,
  getVideoTrailer,
  getVideoTrailers,
} from "../../functions/tmdbFetches";
import CastCrew from "./CastCrewSection";
import { styles } from "./MiddleSectionStyles";
import News from "./news";
import PublicReviews from "./PublicReviews";
import { ShowMoreImages, ShowMoreVideos } from "./ShowMoreButtons";
import SimilarFilms from "./similarFilm";

const YTLink = "https://www.youtube.com/embed/";
const img_url = "https://image.tmdb.org/t/p/w500";

export default function MiddleSection({ mediaId, mediaType, token }) {
  const [filmData, setFilmData] = useState(null);
  const [videoTrailer, setVideoTrailer] = useState(null);
  const [movieImages, setMovieImages] = useState([]);
  const [videoTrailers, setVideoTrailers] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const fetchedFilmData = await getFilmData(mediaId, mediaType);
      const fetchedVideoTrailer = await getVideoTrailer(mediaId, mediaType);
      const fetchedMovieImages = await getMovieImages(mediaId, mediaType);
      const fetchedVideoTrailers = await getVideoTrailers(mediaId, mediaType);

      setFilmData(fetchedFilmData);
      setVideoTrailer(fetchedVideoTrailer);
      setMovieImages(fetchedMovieImages);
      setVideoTrailers(fetchedVideoTrailers);
    }
    fetchData();
  }, [mediaId, mediaType]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {videoTrailer && (
        <WebView
          source={{
            uri: `${YTLink}${videoTrailer}?autoplay=1&mute=1&controls=1`,
          }}
          style={styles.movieVideo}
          allowsInlineMediaPlayback={true}
          javaScriptEnabled={true}
          domStorageEnabled={true}
        />
      )}

      {filmData && <News title={filmData.title} />}

      {filmData && (
        <PublicReviews mediaId={mediaId} title={filmData.title} token={token} />
      )}

      <View style={styles.section}>
        <CastCrew mediaId={mediaId} mediaType={mediaType} />
        <SimilarFilms mediaId={mediaId} mediaType={mediaType} />

        <View style={styles.imagesSection}>
          <View style={styles.headers}>
            <Text style={styles.headerText}>Images</Text>
            <ShowMoreImages mediaId={mediaId} mediaType={mediaType} />
          </View>
          <ScrollView horizontal style={styles.imagesParent}>
            {movieImages.backdrops?.slice(0, 8).map((image) => (
              <Image
                key={image.file_path}
                source={{ uri: img_url + image.file_path }}
                style={styles.movieImage}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.videosSection}>
          <View style={styles.headers}>
            <Text style={styles.headerText}>Videos</Text>
            <ShowMoreVideos mediaId={mediaId} mediaType={mediaType} />
          </View>
          <ScrollView
            horizontal
            style={styles.videosParent}
            snapToInterval={310}
            snapToAlignment="start"
            decelerationRate="fast"
            showsHorizontalScrollIndicator={false}
          >
            {Array.isArray(videoTrailers) && videoTrailers.length > 0 ? (
              videoTrailers
                .slice(0, 7)
                .map((item) => (
                  <WebView
                    key={item.key}
                    source={{ uri: `${YTLink}${item.key}` }}
                    style={styles.ytVideo}
                  />
                ))
            ) : (
              <Text>No videos available</Text>
            )}
          </ScrollView>
        </View>
      </View>
    </ScrollView>
  );
}
