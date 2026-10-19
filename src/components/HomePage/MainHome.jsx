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
import {
  getNowPlaying,
  getTrendingMovies,
  getTrendingShows,
  getUpcoming,
} from "../../functions/tmdbFetches";
import MovieCard from "../global/MovieCard/MovieCard";
import { styles } from "./MainHomeStyles";
import GenreMovies from "./MoviesForAll/genreFilms";
import MoviesForAllMain from "./MoviesForAll/moviesForAll";
import { sectionTitleStyles } from "./sectionTitleStyle";

const MainHome = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [trendingShows, setTrendingShows] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const movies = await getTrendingMovies();
      const shows = await getTrendingShows();
      const now = await getNowPlaying();
      const up = await getUpcoming();
      const newsData = await fetchMovieNews("films");

      setTrendingMovies(movies);
      setTrendingShows(shows);
      setNowPlaying(now);
      setUpcoming(up);
      setNews(newsData);
    };
    fetchData();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View>
        <Text style={sectionTitleStyles.sectionTitle}>
          Trending Movies This Week
        </Text>
        <ScrollView
          horizontal
          style={styles.section}
          showsHorizontalScrollIndicator={false}
        >
          {trendingMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              title={movie.title}
              posterPath={movie.poster_path}
              id={movie.id}
              voteAverage={movie.vote_average}
              voteCount={movie.vote_count}
              imgURL={"https://image.tmdb.org/t/p/w500"}
              mediaType="movie"
            />
          ))}
        </ScrollView>
      </View>

      <View>
        <Text style={sectionTitleStyles.sectionTitle}>
          Trending Shows This Week
        </Text>
        <ScrollView
          horizontal
          style={styles.section}
          showsHorizontalScrollIndicator={false}
        >
          {trendingShows.map((show) => (
            <MovieCard
              key={show.id}
              title={show.name}
              posterPath={show.poster_path}
              id={show.id}
              voteAverage={show.vote_average}
              voteCount={show.vote_count}
              imgURL={"https://image.tmdb.org/t/p/w500"}
              mediaType="tv"
            />
          ))}
        </ScrollView>
      </View>

      <View>
        <Text style={sectionTitleStyles.sectionTitle}>Now In Theatres</Text>
        <ScrollView
          horizontal
          style={styles.section}
          showsHorizontalScrollIndicator={false}
        >
          {nowPlaying.map((movie) => (
            <MovieCard
              key={movie.id}
              title={movie.original_title}
              posterPath={movie.poster_path}
              id={movie.id}
              voteAverage={movie.vote_average}
              voteCount={movie.vote_count}
              imgURL={"https://image.tmdb.org/t/p/w500"}
              mediaType="movie"
            />
          ))}
        </ScrollView>
      </View>

      <MoviesForAllMain />

      <View>
        <Text style={sectionTitleStyles.sectionTitle}>New and Upcoming</Text>
        <ScrollView
          horizontal
          style={styles.section}
          showsHorizontalScrollIndicator={false}
        >
          {upcoming.map((movie) => (
            <MovieCard
              key={movie.id}
              title={movie.original_title}
              posterPath={movie.poster_path}
              id={movie.id}
              voteAverage={movie.vote_average}
              voteCount={movie.vote_count}
              imgURL={"https://image.tmdb.org/t/p/w500"}
              mediaType="movie"
            />
          ))}
        </ScrollView>
      </View>

      <GenreMovies />

      <View>
        {news && news.length > 0 && (
          <>
            <Text style={sectionTitleStyles.sectionTitle}>Recent News</Text>
            <View style={styles.newsList}>
              {news.map((article, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.newsItem}
                  onPress={() => Linking.openURL(article.url)}
                >
                  <Image
                    source={{ uri: article.urlToImage }}
                    style={styles.newsImage}
                  />
                  <View style={styles.newsContent}>
                    <Text style={styles.newsTitle}>
                      {article.title.slice(0, 100)}
                    </Text>
                    <Text style={styles.newsDescription}>
                      {article.description}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
};

export default MainHome;
