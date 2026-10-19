// import { LinearGradient } from "expo-linear-gradient";
// import { useEffect, useState } from "react";
// import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
// import { getFilmRatings } from "../../functions/MongoDBGets";
// import { getCreditsData } from "../../functions/tmdbFetches";
// import FilmRatings from "./FilmRatings";
// import Genres from "./Genres";
// import RatingSection from "./RatingSection";
// import SeasonsInfo from "./seasonsInfo";
// import styles from "./TopSectionStyle";
// import WatchListFunctions from "./WatchListFunctions";

// const TopSection = ({ mediaId, mediaType, mediaData, token }) => {
//   const [credits, setCredits] = useState(null);
//   const [filmRatings, setFilmRatings] = useState(null);
//   const [isExpanded, setIsExpanded] = useState(false);
//   const [noReviews, setNoReviews] = useState({});

//   useEffect(() => {
//     const getReviewsNo = async () => {
//       try {
//         const response = await getFilmRatings(mediaId);
//         setNoReviews(response);
//       } catch (error) {
//         throw error;
//       }
//     };
//     getReviewsNo();
//   }, [mediaId]);

//   const toggleOverview = () => {
//     setIsExpanded(!isExpanded);
//   };

//   useEffect(() => {
//     async function fetchRatings() {
//       try {
//         const ratings = await getFilmRatings(mediaId);
//         setFilmRatings(ratings);
//       } catch (error) {
//         throw error;
//       }
//     }
//     fetchRatings();
//   }, [mediaId]);

//   useEffect(() => {
//     async function fetchCredits() {
//       try {
//         const creditsData = await getCreditsData(mediaId, mediaType);

//         setCredits(creditsData);
//       } catch (error) {
//         throw error;
//       }
//     }
//     fetchCredits();
//   }, [mediaId, mediaType]);

//   if (!mediaData || !credits) {
//     return null;
//   }

//   const releaseYear =
//     mediaData.releaseDate?.slice(0, 4) ||
//     mediaData.firstAirDate?.slice(0, 4) ||
//     "Unknown";
//   const directorName = credits.crewList?.[0]?.name || "Unknown Director";

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <View style={styles.posterSection}>
//         {mediaData.poster && (
//           <Image source={{ uri: mediaData.poster }} style={styles.poster} />
//         )}

//         <View style={styles.topDetails}>
//           <View>
//             <Text style={styles.title}>
//               {mediaData.title || "Unknown Title"}
//             </Text>
//             <View style={styles.yearDirector}>
//               <Text style={styles.year}>{releaseYear}</Text>
//               <Text style={styles.dot}> • </Text>
//               <Text style={styles.director}>{directorName}</Text>
//             </View>
//           </View>
//           <View style={styles.detailsGrid}>
//             <View style={styles.scoreItem}>
//               <Text style={styles.scoreTitle}>External</Text>
//               <View style={styles.scoreContainer}>
//                 <Image
//                   source={
//                     mediaData && mediaData.rating && mediaData.rating > 75
//                       ? require("../../../assets/bestScore.png")
//                       : mediaData &&
//                           mediaData.rating !== null &&
//                           mediaData.rating <= 50
//                         ? require("../../../assets/worstScore.png")
//                         : require("../../../assets/mediumScore.png")
//                   }
//                   style={[
//                     styles.bucket,
//                     {
//                       width:
//                         mediaData &&
//                         mediaData.rating !== null &&
//                         mediaData.rating > 75
//                           ? 38
//                           : 33,
//                       bottom:
//                         mediaData &&
//                         mediaData.rating !== null &&
//                         mediaData.rating > 75
//                           ? 3
//                           : 0,
//                     },
//                   ]}
//                 />
//                 <Text style={styles.scoreValue}>
//                   {mediaData.rating ? `${mediaData.rating}%` : "N/A"}
//                 </Text>
//               </View>
//             </View>
//             <View style={styles.scoreItem}>
//               <Text style={styles.scoreTitle}>Movie Stuff</Text>
//               <View style={styles.scoreContainer}>
//                 <Image
//                   source={
//                     filmRatings &&
//                     filmRatings.Rating !== null &&
//                     filmRatings.Rating > 75
//                       ? require("../../../assets/bestScore.png")
//                       : filmRatings &&
//                           filmRatings.Rating !== null &&
//                           filmRatings.Rating <= 50
//                         ? require("../../../assets/worstScore.png")
//                         : require("../../../assets/mediumScore.png")
//                   }
//                   style={[
//                     styles.bucket,
//                     {
//                       width:
//                         filmRatings &&
//                         filmRatings.Rating !== null &&
//                         filmRatings.Rating > 75
//                           ? 37
//                           : 33,
//                       bottom:
//                         filmRatings &&
//                         filmRatings.Rating !== null &&
//                         filmRatings.Rating > 75
//                           ? 3
//                           : 0,
//                     },
//                   ]}
//                 />
//                 <Text style={styles.scoreValue}>
//                   {filmRatings && filmRatings.Rating
//                     ? `${filmRatings.Rating}%`
//                     : "N/A"}
//                 </Text>
//               </View>
//             </View>
//           </View>
//           <WatchListFunctions
//             mediaId={mediaId}
//             mediaType={mediaType}
//             title={mediaData.title}
//             token={token}
//           />
//         </View>
//       </View>

//       <View
//         style={[styles.overviewContainer, isExpanded ? styles.expanded : null]}
//       >
//         <Text style={styles.tagline}>{mediaData.tagLine}</Text>
//         <TouchableOpacity onPress={toggleOverview}>
//           <Text style={styles.overviewText}>{mediaData.overview}</Text>
//         </TouchableOpacity>

//         {!isExpanded && (
//           <TouchableOpacity
//             onPress={toggleOverview}
//             style={styles.fadeOverlayWrapper}
//           >
//             <LinearGradient
//               colors={["rgba(20, 40, 40, 0.5)", "rgb(20, 40, 40)"]}
//               style={styles.fadeOverlay}
//             />
//           </TouchableOpacity>
//         )}
//       </View>

//       <View style={styles.largeScreenYTVideoSection}>
//         <View style={styles.detailsSection}>
//           <Text style={styles.detailsTitle}>Details</Text>
//           <View style={styles.details}>
//             <View style={styles.detailBit}>
//               <Text style={styles.detailTitle}>DIRECTOR</Text>
//               <View style={styles.detailContentContainer}>
//                 <Text style={styles.detailContent}>{directorName}</Text>
//               </View>
//             </View>

//             <View style={styles.detailBit}>
//               <Text style={styles.detailTitle}>RUNTIME</Text>
//               <View style={styles.detailContentContainer}>
//                 <Text style={styles.detailContent}>
//                   {mediaData.runtime || "N/A"}
//                 </Text>
//               </View>
//             </View>

//             <View style={styles.detailBit}>
//               <Text style={styles.detailTitle}>RELEASE DATE</Text>
//               <View style={styles.detailContentContainer}>
//                 <Text style={styles.detailContent}>
//                   {mediaData.releaseDate || mediaData.firstAirDate || "Unknown"}
//                 </Text>
//               </View>
//             </View>

//             <View style={styles.detailBit}>
//               <Text style={styles.detailTitle}>NUMBER OF REVIEWS</Text>
//               <View style={styles.detailContentContainer}>
//                 <Text style={styles.detailContent}>
//                   {noReviews.NumberReviews || 0}
//                 </Text>
//               </View>
//             </View>

//             {mediaType === "movie" && (
//               <View style={styles.detailBit}>
//                 <Text style={styles.detailTitle}>BOX OFFICE</Text>
//                 <View style={styles.detailContentContainer}>
//                   <Text style={styles.detailContent}>
//                     $
//                     {(
//                       Math.round(mediaData.revenue / 100000) * 100000
//                     ).toLocaleString()}
//                   </Text>
//                 </View>
//               </View>
//             )}
//             <Genres genres={mediaData.genres} mediaType={mediaType} />
//           </View>
//           {mediaType === "tv" && <SeasonsInfo mediaData={mediaData} />}
//         </View>
//       </View>

//       <FilmRatings mediaId={mediaId} mediaType={mediaType} />

//       <RatingSection
//         mediaId={mediaId}
//         mediaType={mediaType}
//         genres={mediaData.genres}
//         releaseDate={mediaData.releaseDate}
//         runtime={mediaType === "movie" ? mediaData.runtimeMins : 0}
//         mediaData={mediaData}
//         token={token}
//       />
//     </ScrollView>
//   );
// };

// export default TopSection;

import { useEffect, useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { getFilmRatings } from "../../functions/MongoDBGets";
import { getCreditsData } from "../../functions/tmdbFetches";
import FilmRatings from "./FilmRatings";
import Genres from "./Genres";
import RatingSection from "./RatingSection";
import SeasonsInfo from "./seasonsInfo";
import styles from "./TopSectionStyle";
import WatchListFunctions from "./WatchListFunctions";

const TopSection = ({ mediaId, mediaType, mediaData, token }) => {
  const [credits, setCredits] = useState(null);
  const [filmRatings, setFilmRatings] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);

  // Combined the duplicate getFilmRatings calls into one effect
  useEffect(() => {
    async function fetchRatings() {
      try {
        const ratings = await getFilmRatings(mediaId);
        setFilmRatings(ratings);
      } catch (error) {
        console.error("Failed to fetch film ratings:", error);
      }
    }
    fetchRatings();
  }, [mediaId]);

  useEffect(() => {
    async function fetchCredits() {
      try {
        const creditsData = await getCreditsData(mediaId, mediaType);
        setCredits(creditsData);
      } catch (error) {
        console.error("Failed to fetch credits:", error);
      }
    }
    fetchCredits();
  }, [mediaId, mediaType]);

  if (!mediaData || !credits) return null;

  const toggleOverview = () => setIsExpanded(!isExpanded);

  const releaseYear =
    mediaData.releaseDate?.slice(0, 4) ||
    mediaData.firstAirDate?.slice(0, 4) ||
    "Unknown";
  const directorName = credits.crewList?.[0]?.name || "Unknown Director";

  // Helper function to clean up the massive ternary operators in the JSX
  const getBucketData = (score) => {
    if (score === null || score === undefined) {
      return {
        img: require("../../../assets/mediumScore.png"),
        width: 33,
        bottom: 0,
      };
    }
    if (score > 75) {
      return {
        img: require("../../../assets/bestScore.png"),
        width: 38,
        bottom: 3,
      };
    }
    if (score <= 50) {
      return {
        img: require("../../../assets/worstScore.png"),
        width: 33,
        bottom: 0,
      };
    }
    return {
      img: require("../../../assets/mediumScore.png"),
      width: 33,
      bottom: 0,
    };
  };

  const externalBucket = getBucketData(mediaData.rating);
  const internalBucket = getBucketData(filmRatings?.Rating);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.posterSection}>
        {mediaData.poster && (
          <Image source={{ uri: mediaData.poster }} style={styles.poster} />
        )}

        <View style={styles.topDetails}>
          <View>
            <Text
              style={styles.title}
              numberOfLines={2}
              adjustsFontSizeToFit={true}
            >
              {mediaData.title || "Unknown Title"}
            </Text>

            <View style={styles.yearDirector}>
              <Text style={styles.year}>{releaseYear}</Text>
              <Text style={styles.dot}> • </Text>
              <Text style={styles.director} numberOfLines={1}>
                {directorName}
              </Text>
            </View>
          </View>

          <View style={styles.detailsGrid}>
            <View style={styles.scoreItem}>
              <Text style={styles.scoreTitle}>External</Text>
              <View style={styles.scoreContainer}>
                <Image
                  source={externalBucket.img}
                  style={[
                    styles.bucket,
                    {
                      width: externalBucket.width,
                      bottom: externalBucket.bottom,
                    },
                  ]}
                />
                <Text style={styles.scoreValue}>
                  {mediaData.rating ? `${mediaData.rating}%` : "N/A"}
                </Text>
              </View>
            </View>

            <View style={styles.scoreItem}>
              <Text style={styles.scoreTitle}>Movie Stuff</Text>
              <View style={styles.scoreContainer}>
                <Image
                  source={internalBucket.img}
                  style={[
                    styles.bucket,
                    {
                      width: internalBucket.width,
                      bottom: internalBucket.bottom,
                    },
                  ]}
                />
                <Text style={styles.scoreValue}>
                  {filmRatings?.Rating ? `${filmRatings.Rating}%` : "N/A"}
                </Text>
              </View>
            </View>
          </View>

          <WatchListFunctions
            mediaId={mediaId}
            mediaType={mediaType}
            title={mediaData.title}
            token={token}
          />
        </View>
      </View>

      <View style={styles.overviewContainer}>
        <Text style={styles.tagline}>{mediaData.tagLine}</Text>
        <TouchableOpacity onPress={toggleOverview} activeOpacity={0.8}>
          <Text style={styles.overviewText}>{mediaData.overview}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.largeScreenYTVideoSection}>
        <View style={styles.detailsSection}>
          <Text style={styles.detailsTitle}>Details</Text>
          <View style={styles.details}>
            <View style={styles.detailBit}>
              <Text style={styles.detailTitle}>DIRECTOR</Text>
              <View style={styles.detailContentContainer}>
                <Text style={styles.detailContent}>{directorName}</Text>
              </View>
            </View>

            <View style={styles.detailBit}>
              <Text style={styles.detailTitle}>RUNTIME</Text>
              <View style={styles.detailContentContainer}>
                <Text style={styles.detailContent}>
                  {mediaData.runtime || "N/A"}
                </Text>
              </View>
            </View>

            <View style={styles.detailBit}>
              <Text style={styles.detailTitle}>RELEASE DATE</Text>
              <View style={styles.detailContentContainer}>
                <Text style={styles.detailContent}>
                  {mediaData.releaseDate || mediaData.firstAirDate || "Unknown"}
                </Text>
              </View>
            </View>

            <View style={styles.detailBit}>
              <Text style={styles.detailTitle}>NUMBER OF REVIEWS</Text>
              <View style={styles.detailContentContainer}>
                <Text style={styles.detailContent}>
                  {filmRatings?.NumberReviews || 0}
                </Text>
              </View>
            </View>

            {mediaType === "movie" && mediaData.revenue > 0 && (
              <View style={styles.detailBit}>
                <Text style={styles.detailTitle}>BOX OFFICE</Text>
                <View style={styles.detailContentContainer}>
                  <Text style={styles.detailContent}>
                    ${mediaData.revenue.toLocaleString()}
                  </Text>
                </View>
              </View>
            )}

            <Genres genres={mediaData.genres} mediaType={mediaType} />
          </View>
          {mediaType === "tv" && <SeasonsInfo mediaData={mediaData} />}
        </View>
      </View>

      <FilmRatings mediaId={mediaId} mediaType={mediaType} />

      <RatingSection
        mediaId={mediaId}
        mediaType={mediaType}
        genres={mediaData.genres}
        releaseDate={mediaData.releaseDate}
        runtime={mediaType === "movie" ? mediaData.runtimeMins : 0}
        mediaData={mediaData}
        token={token}
      />
    </ScrollView>
  );
};

export default TopSection;
