import * as SecureStore from "expo-secure-store";
import { useCallback } from "react";
import { backendURL } from "../constants/backendURL";
const APIKEY = "bacf2fc34ab8b71db7949942e4b1d87f";

async function fetchMovieData(movieId, type) {
  const url = `https://api.themoviedb.org/3/${type}/${movieId}?api_key=${APIKEY}`;
  const response = await fetch(url);

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  return {
    poster_path: data.poster_path,
  };
}

const useGetFriendData = (currentFriend, setFriendData, setLoading) => {
  const getFriendData = useCallback(async () => {
    try {
      setLoading(true);
      const token = await SecureStore.getItemAsync("token");
      if (!token) return null;

      const response = await fetch(
        `${backendURL}/api/getFriendData?friend=${currentFriend}`,
        {
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        },
      );

      const { friendData } = await response.json();

      if (!friendData) {
        setFriendData({ recentReviews: [], FStarReviews: [] }); // Default empty state
        return;
      }

      const enrichedRecentReviews =
        friendData.recentReviews?.length > 0
          ? await Promise.all(
              friendData.recentReviews.slice(0, 6).map(async (movie) => {
                const movieData = await fetchMovieData(
                  movie.mediaId,
                  movie.mediaType,
                );

                return {
                  mediaId: movie.mediaId,
                  mediaType: movie.mediaType,
                  ...movieData,
                };
              }),
            )
          : [];

      // Enrich 5-star reviews
      const enrichedFStarReviews =
        friendData.FStarReviews?.length > 0
          ? await Promise.all(
              friendData.FStarReviews.map(async (movie) => {
                const FStarData = await fetchMovieData(
                  movie.mediaId,
                  movie.mediaType,
                );
                return {
                  mediaId: movie.mediaId,
                  mediaType: movie.mediaType,
                  ...FStarData,
                };
              }),
            )
          : [];

      // Calculate total watch time & film count
      const { totalLength, NoFilmsWatched } = enrichedRecentReviews.reduce(
        (stats, { MovieData }) => ({
          totalLength: stats.totalLength + (MovieData?.runtime || 0),
          NoFilmsWatched: stats.NoFilmsWatched + (MovieData?.runtime ? 1 : 0),
        }),
        { totalLength: 0, NoFilmsWatched: 0 },
      );

      setFriendData({
        ...friendData,
        recentReviews: enrichedRecentReviews,
        FStarReviews: enrichedFStarReviews,
        totalLength,
        NoFilmsWatched,
      });
    } catch (error) {
      setFriendData({ recentReviews: [], FStarReviews: [] }); // Fallback state
      throw error;
    } finally {
      setLoading(false);
    }
  }, [currentFriend, setFriendData, setLoading]);

  return getFriendData;
};

export default useGetFriendData;
