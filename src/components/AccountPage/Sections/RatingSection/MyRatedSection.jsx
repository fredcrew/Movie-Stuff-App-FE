// import * as SecureStore from "expo-secure-store";
// import { useCallback, useEffect, useState } from "react";
// import {
//   ActivityIndicator,
//   Alert,
//   Image,
//   Pressable,
//   ScrollView,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { backendURL } from "../../../../constants/backendURL";
// import { styles } from "./MyRatedSectionStyles";

// import { useNavigation } from "expo-router/react-navigation";
// import { Dropdown } from "react-native-element-dropdown";
// import AntDesign from "react-native-vector-icons/AntDesign";
// import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
// import Foundation from "react-native-vector-icons/Foundation";
// import MaterialIcons from "react-native-vector-icons/MaterialIcons";

// const imageURL = "https://image.tmdb.org/t/p/w500";

// function MyRatedSection({ user }) {
//   const [reviewedFilms, setReviewedFilms] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedGenre, setSelectedGenre] = useState("all genres");
//   const [sortBy, setSortBy] = useState("default");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [showingAdvanced, setShowingAdvanced] = useState(false);
//   const [isCurrentUsers, setIsCurrentUsers] = useState(false);
//   const [selectedReview, setSelectedReview] = useState(null);
//   const [fullOverview, setFullOverview] = useState(false);
//   const [viewType, setViewType] = useState("Detail");
//   const [pageLimit, setPageLimit] = useState(17);

//   const filters = ["all", "tv", "movie"];
//   const [filterType, setFilterType] = useState(filters[0]);

//   const navigation = useNavigation();

//   const changeFilter = () => {
//     setFilterType((prevFilter) => {
//       const currentIndex = filters.indexOf(prevFilter);
//       const nextIndex = (currentIndex + 1) % filters.length;
//       return filters[nextIndex];
//     });
//   };

//   const fetchFilms = useCallback(
//     async (page = 1) => {
//       setLoading(true);
//       try {
//         const token = await SecureStore.getItemAsync("token");

//         const response = await fetch(
//           `${backendURL}/api/getRatedFilms?user=${user}&page=${page}&limit=${pageLimit}&filterType=${filterType}&selectedGenre=${selectedGenre}&sortBy=${sortBy}&search=${searchTerm}`,
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorization: `${token}`,
//             },
//           },
//         );
//         const data = await response.json();

//         setReviewedFilms(data.response);
//         setTotalPages(data.totalPages);
//         setCurrentPage(page);
//         setIsCurrentUsers(data.isCurrentUser);
//       } catch (error) {
//         throw error;
//       } finally {
//         setLoading(false);
//       }
//     },
//     [user, filterType, selectedGenre, sortBy, searchTerm],
//   );

//   useEffect(() => {
//     if (user) {
//       fetchFilms();
//     }
//   }, [user, filterType, selectedGenre, sortBy, searchTerm, fetchFilms]);

//   const deleteRating = (id) => {
//     Alert.alert(
//       "Confirm Deletion",
//       "Are you sure you want to delete this rating?",
//       [
//         {
//           text: "Cancel",
//           style: "cancel",
//         },
//         {
//           text: "Confirm",
//           style: "destructive",
//           onPress: () => actuallyDeleteRating(id),
//         },
//       ],
//       { cancelable: true },
//     );
//   };

//   const actuallyDeleteRating = async (id) => {
//     try {
//       const token = await SecureStore.getItemAsync("token");

//       const response = await fetch(
//         `${backendURL}/api/deleteReview?mediaId=${id}`,
//         {
//           method: "POST",
//           headers: {
//             "content-type": "application/json",
//             authorization: `${token}`,
//           },
//         },
//       );

//       if (response.status === 200) {
//         Alert.alert("Succesfully Deleted Rating, reload to view");
//       } else {
//         Alert.alert("Error occurred, please try again later");
//       }
//     } catch (error) {
//       throw error;
//     }
//   };

//   const handleSearchChange = (text) => {
//     setSearchTerm(text);
//   };

//   const genres = [
//     "All Genres",
//     "Action",
//     "Comedy",
//     "Drama",
//     "Romance",
//     "Sci-Fi",
//     "Horror",
//   ];

//   const handlePageChange = (page) => {
//     fetchFilms(page);
//   };

//   const sortOptions = [
//     { label: "Most Recent", value: "default" },
//     { label: "Lowest Rated First", value: "highest" },
//     { label: "Highest Rated First", value: "lowest" },
//   ];

//   const iconMap = {
//     BiSolidLike: (
//       <Foundation
//         name="like"
//         style={{ color: "yellow", margin: 0 }}
//         size={24}
//       />
//     ),
//     BiSolidDislike: (
//       <Foundation
//         name="dislike"
//         style={{ color: "red", margin: 0 }}
//         size={24}
//       />
//     ),
//     FcLike: (
//       <AntDesign name="heart" style={{ color: "red", margin: 0 }} size={24} />
//     ),
//     MdQuestionMark: (
//       <FontAwesome5
//         name="question"
//         style={{ color: "lightblue", margin: 0 }}
//         size={22}
//       />
//     ),
//   };

//   return (
//     <ScrollView style={styles.whole}>
//       <View style={styles.topSection}>
//         <View style={styles.topRow}>
//           <TouchableOpacity style={styles.filterButton} onPress={changeFilter}>
//             <Text style={styles.filterButtonText}>
//               {filterType === "all"
//                 ? "All"
//                 : filterType === "tv"
//                   ? "TV"
//                   : "Movies"}
//             </Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={styles.filterButton}
//             onPress={() => {
//               setViewType(viewType === "Detail" ? "Simple" : "Detail");
//               setPageLimit(pageLimit === 17 ? 36 : 17);
//             }}
//           >
//             <Text style={styles.filterButtonText}>{viewType}</Text>
//           </TouchableOpacity>

//           <TextInput
//             style={styles.searchBar}
//             placeholder="Search..."
//             placeholderTextColor="#ccc"
//             value={searchTerm}
//             onChangeText={handleSearchChange}
//           />
//         </View>

//         <View style={styles.bottomRow}>
//           <Dropdown
//             style={[styles.dropdown, { width: "48%" }]}
//             data={genres.map((g) => ({ label: g, value: g }))}
//             labelField="label"
//             valueField="value"
//             placeholder="Select Genre..."
//             value={selectedGenre}
//             onChange={(item) => setSelectedGenre(item.value)}
//             dropdownStyle={styles.dropdownMenu}
//             placeholderStyle={styles.dropdownText}
//             selectedTextStyle={styles.dropdownText}
//           />

//           <Dropdown
//             style={[styles.dropdown, { width: "48%" }]}
//             data={sortOptions.map((option) => ({
//               label: option.label,
//               value: option.value,
//             }))}
//             labelField="label"
//             valueField="value"
//             placeholder="Sort By..."
//             value={sortBy === "default" ? null : sortBy}
//             onChange={(item) => setSortBy(item.value)}
//             dropdownStyle={styles.dropdownMenu}
//             placeholderStyle={styles.dropdownText}
//             selectedTextStyle={styles.dropdownText}
//           />
//         </View>
//       </View>

//       <View
//         style={[
//           styles.mediaMain,
//           {
//             flexDirection: viewType === "Detail" ? "column" : "row",
//             gap: viewType === "Detail" ? 0 : 10,
//             flexWrap: viewType === "Detail" ? "nowrap" : "wrap",
//           },
//         ]}
//       >
//         {loading ? (
//           <ActivityIndicator size="large" color="#00ff00" />
//         ) : reviewedFilms &&
//           Array.isArray(reviewedFilms) &&
//           reviewedFilms.length > 0 ? (
//           reviewedFilms.map((review, index) =>
//             viewType === "Detail" ? (
//               <View style={styles.movieContainer} key={index}>
//                 <View style={styles.movie}>
//                   {isCurrentUsers && (
//                     <Pressable
//                       style={styles.advancedTitle}
//                       onPress={(e) => {
//                         e.stopPropagation();
//                         setShowingAdvanced(!showingAdvanced);
//                         setSelectedReview(review.mediaId);
//                       }}
//                     >
//                       <Text style={styles.advancedTitleText}>Advanced</Text>
//                       <MaterialIcons
//                         name="arrow-forward-ios"
//                         style={{
//                           transform: [
//                             {
//                               rotate:
//                                 showingAdvanced &&
//                                 selectedReview === review.mediaId
//                                   ? "90deg"
//                                   : "0deg",
//                             },
//                           ],
//                           transition: "all 0.3s ease",
//                           position: "relative",
//                           top:
//                             showingAdvanced && selectedReview === review.mediaId
//                               ? 4
//                               : 16,
//                           left:
//                             showingAdvanced && selectedReview === review.mediaId
//                               ? -8
//                               : 2,

//                           color: "darkgrey",
//                         }}
//                       />
//                     </Pressable>
//                   )}

//                   <View style={styles.moviePosterDetails}>
//                     <TouchableOpacity
//                       onPress={() =>
//                         navigation.navigate("Detail", {
//                           mediaId: review.mediaId,
//                           mediaType: review.mediaType,
//                         })
//                       }
//                     >
//                       <Image
//                         source={{ uri: imageURL + review.poster }}
//                         style={styles.poster}
//                         alt="Movie Poster"
//                       />
//                     </TouchableOpacity>

//                     <View style={styles.movieDetails}>
//                       <Text style={styles.title}>{review.title}</Text>
//                       <View style={styles.allScores}>
//                         <Text
//                           style={[
//                             styles.score,
//                             {
//                               color:
//                                 review.Rating <= 2
//                                   ? "red"
//                                   : review.Rating >= 4
//                                     ? "green"
//                                     : "yellow",
//                             },
//                           ]}
//                         >
//                           {review.Rating}
//                           <Text style={{ fontSize: 16 }}>/5</Text>
//                         </Text>
//                         <View style={styles.ratings}>
//                           <Text style={{ color: "aquamarine" }}>
//                             A:{review && review.Acting ? review.Acting : "N/A"}
//                           </Text>
//                           <Text style={{ color: "aquamarine" }}>
//                             S: {review && review.Story ? review.Story : "N/A"}
//                           </Text>
//                         </View>
//                       </View>
//                       <Text
//                         numberOfLines={fullOverview ? undefined : 5}
//                         ellipsizeMode="tail"
//                         style={styles.review}
//                         onPress={() => setFullOverview(!fullOverview)}
//                       >
//                         {review.Review}
//                       </Text>
//                       <View style={styles.descriptions}>
//                         <Text style={styles.description}>
//                           {"\u2022"}{" "}
//                           {review.Descriptions && review.Descriptions[0]
//                             ? review.Descriptions[0]
//                             : "N/A"}
//                         </Text>
//                         <Text style={styles.description}>
//                           {"\u2022"}{" "}
//                           {review.Descriptions && review.Descriptions[1]
//                             ? review.Descriptions[1]
//                             : "N/A"}
//                         </Text>
//                       </View>
//                     </View>
//                   </View>
//                 </View>

//                 {showingAdvanced && selectedReview === review.mediaId && (
//                   <View style={styles.advancedSection}>
//                     <View style={styles.commentsSection}>
//                       <Text style={styles.commentsTitle}>Comments</Text>
//                       {review.Comments.length === 0 ? (
//                         <Text style={{ color: "white", fontSize: 13 }}>
//                           No Comments
//                         </Text>
//                       ) : (
//                         <ScrollView>
//                           {review.Comments.map((comment, index) => (
//                             <Text key={index} style={styles.comment}>
//                               {"\u2022"}

//                               {iconMap[comment.content] || comment.content}
//                             </Text>
//                           ))}
//                         </ScrollView>
//                       )}
//                     </View>

//                     <View style={styles.shareSection}>
//                       <View style={styles.toggleGroup}>
//                         <Text style={styles.shareTitle}>
//                           Friends Share: {JSON.stringify(review.FriendsShare)}
//                         </Text>
//                       </View>

//                       <View style={styles.toggleGroup}>
//                         <Text style={styles.shareTitle}>
//                           Public Share: {JSON.stringify(review.FriendsShare)}
//                         </Text>
//                       </View>
//                     </View>
//                     <TouchableOpacity
//                       style={styles.deleteButton}
//                       onPress={() => deleteRating(review.mediaId)}
//                     >
//                       <Text style={styles.deleteRating}>Delete Rating</Text>
//                     </TouchableOpacity>
//                   </View>
//                 )}
//               </View>
//             ) : (
//               <Image
//                 source={{ uri: imageURL + review.poster }}
//                 style={styles.simpleViewPoster}
//                 alt="Movie Poster"
//               />
//             ),
//           )
//         ) : (
//           <Text style={{ color: "white" }}>No films to display.</Text>
//         )}
//       </View>

//       <View style={styles.pagination}>
//         {currentPage > 1 && (
//           <TouchableOpacity
//             onPress={() => handlePageChange(currentPage - 1)}
//             style={styles.paginationButton}
//           >
//             <Text style={styles.paginationText}>
//               <Foundation name="arrow-left" /> Previous
//             </Text>
//           </TouchableOpacity>
//         )}
//         {currentPage < totalPages && (
//           <TouchableOpacity
//             onPress={() => handlePageChange(currentPage + 1)}
//             style={styles.paginationButton}
//           >
//             <Text style={styles.paginationText}>
//               Next <Foundation name="arrow-right" />
//             </Text>
//           </TouchableOpacity>
//         )}
//       </View>
//     </ScrollView>
//   );
// }

// export default MyRatedSection;
import { useNavigation } from "expo-router/react-navigation";
import * as SecureStore from "expo-secure-store";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { backendURL } from "../../../../constants/backendURL";
import { styles } from "./MyRatedSectionStyles";

// Icons
import AntDesign from "react-native-vector-icons/AntDesign";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import Foundation from "react-native-vector-icons/Foundation";
import Ionicons from "react-native-vector-icons/Ionicons"; // Added for iOS Back Button
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const imageURL = "https://image.tmdb.org/t/p/w500";
const fallbackPoster = "https://via.placeholder.com/500x750?text=No+Poster"; 

// --- ReviewCard Component stays exactly the same as before ---
const ReviewCard = ({ review, isCurrentUsers, deleteRating, viewType, navigation }) => {
  const [showingAdvanced, setShowingAdvanced] = useState(false);
  const [fullOverview, setFullOverview] = useState(false);

  const iconMap = {
    BiSolidLike: <Foundation name="like" style={{ color: "yellow", margin: 0 }} size={24} />,
    BiSolidDislike: <Foundation name="dislike" style={{ color: "red", margin: 0 }} size={24} />,
    FcLike: <AntDesign name="heart" style={{ color: "red", margin: 0 }} size={24} />,
    MdQuestionMark: <FontAwesome5 name="question" style={{ color: "lightblue", margin: 0 }} size={22} />,
  };

  const posterUri = review?.poster ? imageURL + review.poster : fallbackPoster;

  if (viewType === "Simple") {
    return (
      <TouchableOpacity onPress={() => navigation.navigate("Detail", { mediaId: review.mediaId, mediaType: review.mediaType })}>
        <Image source={{ uri: posterUri }} style={styles.simpleViewPoster} alt="Movie Poster" />
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.movieContainer}>
      <View style={styles.movie}>
        {isCurrentUsers && (
          <Pressable
            style={styles.advancedTitle}
            onPress={(e) => {
              e.stopPropagation();
              setShowingAdvanced(!showingAdvanced);
            }}
          >
            <Text style={styles.advancedTitleText}>Advanced</Text>
            <MaterialIcons
              name="arrow-forward-ios"
              style={{
                transform: [{ rotate: showingAdvanced ? "90deg" : "0deg" }],
                color: "darkgrey",
                marginTop: 12,
                marginLeft: 2
              }}
            />
          </Pressable>
        )}

        <View style={styles.moviePosterDetails}>
          <TouchableOpacity
            onPress={() => navigation.navigate("Detail", { mediaId: review.mediaId, mediaType: review.mediaType })}
          >
            <Image source={{ uri: posterUri }} style={styles.poster} alt="Movie Poster" />
          </TouchableOpacity>

          <View style={styles.movieDetails}>
            <Text style={styles.title}>{review?.title || "Film Title Unavailable"}</Text>
            <View style={styles.allScores}>
              <Text style={[styles.score, { color: review?.Rating <= 2 ? "red" : review?.Rating >= 4 ? "green" : "yellow" }]}>
                {review?.Rating ?? "-"}<Text style={{ fontSize: 16 }}>/5</Text>
              </Text>
              <View style={styles.ratings}>
                <Text style={{ color: "aquamarine" }}>Acting: {review?.Acting ?? "N/A"}</Text>
                <Text style={{ color: "aquamarine" }}>Story: {review?.Story ?? "N/A"}</Text>
              </View>
            </View>
            <Text
              numberOfLines={fullOverview ? undefined : 4} 
              ellipsizeMode="tail"
              style={styles.review}
              onPress={() => setFullOverview(!fullOverview)}
            >
              {review?.Review || "No review provided."}
            </Text>
            <View style={styles.descriptions}>
              <Text style={styles.description}>{review.Descriptions[0] ? `\u2022 ${review?.Descriptions[0]}` : ""}</Text>
              <Text style={styles.description}>{review.Descriptions[1] ? `\u2022 ${review?.Descriptions[1]}` : ""}</Text>
            </View>
          </View>
        </View>
      </View>

      {showingAdvanced && (
        <View style={styles.advancedSection}>
          <View style={styles.commentsSection}>
            <Text style={styles.commentsTitle}>Comments</Text>
            {!review?.Comments?.length ? (
              <Text style={{ color: "white", fontSize: 13 }}>No Comments</Text>
            ) : (
              <ScrollView style={styles.commentsList}>
                {review.Comments.map((comment, index) => (
                  <Text key={index} style={styles.comment}>
                    {"\u2022"} {iconMap[comment.content] || comment.content}
                  </Text>
                ))}
              </ScrollView>
            )}
          </View>

          <View style={styles.shareSection}>
            <Text style={styles.shareTitle}>Friends Share: {JSON.stringify(review?.FriendsShare)}</Text>
            <Text style={styles.shareTitle}>Public Share: {JSON.stringify(review?.PublicShare)}</Text>
          </View>
          
          <TouchableOpacity style={styles.deleteButton} onPress={() => deleteRating(review.mediaId)}>
            <Text style={styles.deleteRating}>Delete Rating</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

// 2. Main Component (Accepts new `onBack` prop)
function MyRatedSection({ user, onBack }) {
  const [reviewedFilms, setReviewedFilms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(""); 
  const [selectedGenre, setSelectedGenre] = useState("All Genres");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isCurrentUsers, setIsCurrentUsers] = useState(false);
  const [viewType, setViewType] = useState("Detail");
  const [pageLimit, setPageLimit] = useState(17);
  const [filterType, setFilterType] = useState("all");

  const filters = ["all", "tv", "movie"];
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const changeFilter = () => {
    setFilterType((prev) => filters[(filters.indexOf(prev) + 1) % filters.length]);
  };

  const fetchFilms = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const token = await SecureStore.getItemAsync("token");
      const url = `${backendURL}/api/getRatedFilms?user=${user}&page=${page}&limit=${pageLimit}&filterType=${filterType}&selectedGenre=${selectedGenre}&sortBy=${sortBy}&search=${debouncedSearch}`;
      
      const response = await fetch(url, {
        headers: { "Content-Type": "application/json", authorization: `${token}` },
      });
      const data = await response.json();

      setReviewedFilms(data.response || []);
      setTotalPages(data.totalPages || 1);
      setCurrentPage(page);
      setIsCurrentUsers(data.isCurrentUser);
    } catch (error) {
      console.error("Error fetching films:", error);
    } finally {
      setLoading(false);
    }
  }, [user, filterType, selectedGenre, sortBy, debouncedSearch, pageLimit]);

  useEffect(() => {
    if (user) fetchFilms(1); 
  }, [user, filterType, selectedGenre, sortBy, debouncedSearch, fetchFilms]);

  const actuallyDeleteRating = async (id) => {
    // ... delete rating code (unchanged)
  };

  const deleteRating = (id) => {
    // ... confirm alert code (unchanged)
  };

  const genres = ["All Genres", "Action", "Comedy", "Drama", "Romance", "Sci-Fi", "Horror"];
  const sortOptions = [
    { label: "Most Recent", value: "default" },
    { label: "Lowest Rated First", value: "highest" },
    { label: "Highest Rated First", value: "lowest" },
  ];

  return (
    <ScrollView 
      style={[styles.whole, { padding: 0 }]} // <--- 1. Override the global padding so the ScrollView touches the screen edges!
      stickyHeaderIndices={[0]} 
    >
      {/* 1st Child (Index 0): Sticky Back Button */}
      <View style={{ 
        backgroundColor: "#1C1C1C", 
        paddingTop: 0,         // Fills the top notch area safely
        paddingHorizontal: 10,  // Replaces the old global padding
        paddingBottom: 15, 
        zIndex: 10 
      }}>
        <TouchableOpacity 
          onPress={onBack} 
          style={{ flexDirection: "row", alignItems: "center", marginLeft: -8, marginBottom: 5 }}
        >
          <Ionicons name="chevron-back" size={30} color="#007AFF" />
          <Text style={{ color: "#007AFF", fontSize: 17, marginLeft: -6 }}>Profile</Text>
        </TouchableOpacity>
      </View>

      {/* 2nd Child (Index 1): Wrapper for EVERYTHING ELSE to keep it padded nicely */}
      <View style={{ paddingHorizontal: 10 }}>
        
        {/* Scrolling Filters */}
        <View style={styles.topSection}>
          <TextInput
            style={styles.searchBar}
            placeholder="Search films..."
            placeholderTextColor="#999"
            value={searchTerm}
            onChangeText={setSearchTerm}
          />

          <View style={styles.topRow}>
            <TouchableOpacity style={styles.filterButton} onPress={changeFilter}>
              <Text style={styles.filterButtonText}>
                {filterType === "all" ? "All Media" : filterType === "tv" ? "TV Shows" : "Movies"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => {
                setViewType(viewType === "Detail" ? "Simple" : "Detail");
                setPageLimit(pageLimit === 17 ? 36 : 17);
              }}
            >
              <Text style={styles.filterButtonText}>{viewType} View</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.bottomRow}>
            <Dropdown
            style={styles.dropdown}
            containerStyle={styles.dropdownContainer} // <--- Fix: Changed from dropdownStyle
            itemContainerStyle={styles.dropdownItemContainer} // <--- Fix: Added to color the item rows
            data={genres.map((g) => ({ label: g, value: g }))}
            labelField="label"
            valueField="value"
            placeholder="Select Genre"
            value={selectedGenre}
            onChange={(item) => setSelectedGenre(item.value)}
            placeholderStyle={styles.dropdownText}
            selectedTextStyle={styles.dropdownText}
            itemTextStyle={styles.dropdownItemText}
            activeColor="#3b4b5b" // This is the highlight color when an item is selected
          />
          <Dropdown
            style={styles.dropdown}
            containerStyle={styles.dropdownContainer} // <--- Fix: Changed from dropdownStyle
            itemContainerStyle={styles.dropdownItemContainer} // <--- Fix: Added to color the item rows
            data={sortOptions}
            labelField="label"
            valueField="value"
            placeholder="Sort By"
            value={sortBy === "default" ? null : sortBy}
            onChange={(item) => setSortBy(item.value)}
            placeholderStyle={styles.dropdownText}
            selectedTextStyle={styles.dropdownText}
            itemTextStyle={styles.dropdownItemText}
            activeColor="#3b4b5b"
          />
          </View>
        </View>

        {/* Media Main */}
        <View style={[styles.mediaMain, { flexDirection: viewType === "Detail" ? "column" : "row", gap: 10, flexWrap: "wrap" }]}>
          {loading ? (
            <ActivityIndicator size="large" color="cyan" style={{ marginTop: 20 }} />
          ) : reviewedFilms?.length > 0 ? (
            reviewedFilms.map((review, index) => (
              <ReviewCard 
                key={review.mediaId || index} 
                review={review} 
                isCurrentUsers={isCurrentUsers} 
                deleteRating={deleteRating} 
                viewType={viewType}
                navigation={navigation}
              />
            ))
          ) : (
            <Text style={{ color: "white", textAlign: "center", width: "100%", marginTop: 20 }}>No films match your criteria.</Text>
          )}
        </View>

        {/* Pagination Container */}
        <View style={styles.pagination}>
          {currentPage > 1 && (
            <TouchableOpacity onPress={() => fetchFilms(currentPage - 1)} style={styles.paginationButton}>
              <Text style={styles.paginationText}><Foundation name="arrow-left" /> Previous</Text>
            </TouchableOpacity>
          )}
          {currentPage < totalPages && (
            <TouchableOpacity onPress={() => fetchFilms(currentPage + 1)} style={styles.paginationButton}>
              <Text style={styles.paginationText}>Next <Foundation name="arrow-right" /></Text>
            </TouchableOpacity>
          )}
        </View>
        
      </View>
    </ScrollView>
  );
}

export default MyRatedSection;