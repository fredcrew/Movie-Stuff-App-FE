// import { useLocalSearchParams } from "expo-router";
// import { useEffect, useState } from "react";
// import {
//   ActivityIndicator,
//   Image,
//   Modal,
//   ScrollView,
//   Text,
//   TouchableOpacity,
//   TouchableWithoutFeedback,
//   View,
// } from "react-native";
// import { globalStyles } from "../../../GlobalStyles";

// import { BlurView } from "expo-blur";
// import * as SecureStore from "expo-secure-store";
// import { backendURL } from "../../../constants/backendURL";
// import BottomStats from "./bottomStats";
// import styles from "./statsPageStyles";
// import TopBar from "./topBar";

// const imageURL = "https://image.tmdb.org/t/p/w92";

// function StatsPage() {
//   const [data, setData] = useState({});
//   const [selectedPerson, setSelectedPerson] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const { friendUserName } = useLocalSearchParams();



//   useEffect(() => {
//     const getData = async () => {
//       try {
//         const token = await SecureStore.getItemAsync("token");
//         const response = await fetch(
//           `${backendURL}/api/getStatsDetails?friendUserName=${friendUserName}`,
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorization: `${token}`,
//             },
//           }
//         );

//         if (response.ok) {
//           const {
//             topPeople,
//             byYear,
//             byMonth,
//             user,
//             total,
//             averageWeek,
//             byWeek,
//             mostHighRatedGenres,
//             mostWGenres,
//             byReleaseYear,
//           } = await response.json();

//           setData({
//             topPeople,
//             byYear,
//             byMonth,
//             user,
//             total,
//             averageWeek,
//             byWeek,
//             mostHighRatedGenres,
//             mostWGenres,
//             byReleaseYear,
//           });
//         } else {
//           throw error;
//         }
//       } catch (error) {
//         throw error;
//       } finally {
//         setLoading(false);
//       }
//     };

//     getData();
//   }, []);

//   const selectedPersonData =
//     data.topPeople?.topCast.find((p) => p.name === selectedPerson) ||
//     data.topPeople?.topDirectors.find((p) => p.name === selectedPerson);

//   if (loading) {
//     return (
//       <View
//         style={{
//           backgroundColor: globalStyles.backgroundColor,
//           height: "100%",
//           width: "100%",
//           alignItems: "center",
//           justifyContent: "center",
//         }}
//       >
//         <ActivityIndicator size="large" color="#00ffcc" />
//       </View>
//     );
//   }

//   if (!data) return null;

//   return (
//     <>
//       <ScrollView contentContainerStyle={styles.main}>
//         <TouchableOpacity 
//           onPress={() => router.back()} 
//           style={{ padding: 15, alignSelf: "flex-start", zIndex: 10 }}
//         >
//           <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>
//             {"< Back"}
//           </Text>
//         </TouchableOpacity>
//         <TopBar data={data} />

//         <View style={styles.wholeMain}>
//           {/* Most Watched Actors Section */}
//           <View style={styles.section}>
//             <Text style={styles.title}>Most Watched Actors</Text>
//             <View style={styles.people}>
//               {data.topPeople?.topCast.map((person, index) => (
//                 <TouchableOpacity
//                   key={index}
//                   onPress={() => setSelectedPerson(person.name)}
//                   style={[
//                     styles.person,
//                     selectedPerson === person.name && styles.selectedPerson,
//                   ]}
//                 >
//                   <Image
//                     source={{ uri: imageURL + person.profile_path }}
//                     style={styles.personImage}
//                   />
//                   <Text style={styles.personText}>{person.name}</Text>
//                   <Text style={styles.personCount}>{person.count}</Text>
//                 </TouchableOpacity>
//               ))}
//             </View>
//           </View>

//           {/* Most Popular Directors Section */}
//           <View style={styles.section}>
//             <Text style={styles.title}>Most Popular Directors</Text>
//             <View style={styles.people}>
//               {data.topPeople?.topDirectors.map((person, index) => (
//                 <TouchableOpacity
//                   key={index}
//                   onPress={() => setSelectedPerson(person.name)}
//                   style={[
//                     styles.person,
//                     selectedPerson === person.name && styles.selectedPerson,
//                   ]}
//                 >
//                   <Image
//                     source={{ uri: imageURL + person.profile_path }}
//                     style={styles.personImage}
//                   />
//                   <Text style={styles.personText}>{person.name}</Text>
//                   <Text style={styles.personCount}>{person.count}</Text>
//                 </TouchableOpacity>
//               ))}
//             </View>
//           </View>
//         </View>

//         {data && <BottomStats data={data} />}
//       </ScrollView>

//       {/* Modal for selected person’s movies */}
//       <Modal
//         visible={!!selectedPerson}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setSelectedPerson(null)}
//       >
//         <TouchableWithoutFeedback onPress={() => setSelectedPerson(null)}>
//           <BlurView intensity={85} tint="dark" style={{ flex: 1 }} />
//         </TouchableWithoutFeedback>

//         {selectedPersonData && (
//           <>
//             <Text
//               style={{
//                 color: "rgba(230, 230, 230, 0.7)",
//                 marginBottom: 10,
//                 fontSize: 17,
//                 textAlign: "center",
//                 position: "absolute",
//                 top: 70,
//                 left: "5%",
//                 width: "90%",
//               }}
//             >
//               Movies you've watched from {selectedPersonData.name}
//             </Text>
//             <View style={styles.allPosters}>
//               <ScrollView
//                 scrollEnabled={selectedPersonData.posterPaths.length > 12}
//                 contentContainerStyle={{
//                   flexDirection: "row",
//                   flexWrap: "wrap",
//                   justifyContent: "center",
//                 }}
//               >
//                 {selectedPersonData.posterPaths.map((poster, idx) => (
//                   <Image
//                     key={idx}
//                     source={{ uri: imageURL + poster }}
//                     style={styles.poster}
//                   />
//                 ))}
//               </ScrollView>
//             </View>
//           </>
//         )}
//       </Modal>
//     </>
//   );
// }

// export default StatsPage;
