// import { useEffect, useState } from "react";
// import {
//   Dimensions,
//   Modal,
//   ScrollView,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { default as Icon, default as Share } from "react-native-vector-icons/FontAwesome";
// import { backendURL } from "../../constants/backendURL";
// import { styles } from "./WatchListFunctionStyle";

// const { width } = Dimensions.get("window");

// function WatchListFunctions({ mediaId, mediaType, title, token }) {
//   const [liked, setLiked] = useState(false);
//   const [watchlists, setWatchlists] = useState([]);
//   const [watchlistCount, setWatchlistCount] = useState(null);
//   const [showWatchlistsPopUp, setShowWatchlistsPopUp] = useState(false);
//   const [showFriendsPopUp, setShowFriendsPopUp] = useState(false);
//   const [myFriends, setMyFriends] = useState([]);
//   const [chosenFriend, setChosenFriend] = useState("");
//   const [currentPopUpWatchlist, setCurrentPopUpWatchlist] = useState("");

//   if (!token) return;

//   useEffect(() => {
//     const checkWatchlist = async () => {
//       try {
//         const response = await fetch(
//           `${backendURL}/api/checkWatchlist?mediaId=${mediaId}`,
//           {
//             headers: {
//               "Content-Type": "application/json",
//               authorization: `${token}`,
//             },
//           },
//         );
//         const data = await response.json();

//         setLiked(data.onWatchList);
//         setWatchlistCount(data.count);
//       } catch (error) {
//         throw error;
//       }
//     };
//     checkWatchlist();
//   }, [mediaId]);

//   const addWatchListFilm = async () => {
//     try {
//       const response = await fetch(
//         `${backendURL}/api/addWatchListFilm?mediaId=${mediaId}&type=${mediaType}`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             authorization: `${token}`,
//           },
//         },
//       );

//       const data = await response.json();

//       if (response.status === 201) {
//         setLiked(true);
//       } else if (response.status === 400) {
//         setWatchlists(data.watchlists);
//         setShowWatchlistsPopUp(true);
//       }
//     } catch (error) {
//       throw error;
//     }
//   };

//   const deleteFromWatchList = async () => {
//     try {
//       const response = await fetch(
//         `${backendURL}/api/deletefromWatchList?mediaId=${mediaId}`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             authorization: `${token}`,
//           },
//         },
//       );

//       if (response.status === 200) {
//         setLiked(false);
//       }
//     } catch (error) {
//       throw error;
//     }
//   };

//   const addWithMultipleWatchlist = async () => {
//     if (currentPopUpWatchlist === "") {
//       return;
//     }
//     try {
//       const response = await fetch(
//         `${backendURL}/api/addWithMultipleWatchlist?watchlist=${currentPopUpWatchlist}&type=${mediaType}&mediaId=${mediaId}`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             authorization: `${token}`,
//           },
//         },
//       );

//       if (response.status === 201) {
//         setShowWatchlistsPopUp(false);
//         setLiked(true);
//       }
//     } catch (error) {
//       throw error;
//     }
//   };

//   const heartToggle = () => {
//     if (!liked) {
//       addWatchListFilm();
//     } else {
//       deleteFromWatchList();
//     }
//   };

//   const getMyFriends = async () => {
//     try {
//       const response = await fetch(`${backendURL}/api/getMyFriends`, {
//         headers: {
//           "Content-Type": "application/json",
//           authorization: `${token}`,
//         },
//       });

//       const data = await response.json();

//       if (response.status === 200) {
//         const acceptedFriends = data.MyFriends.filter(
//           (friend) => friend.AcceptedRequest,
//         );
//         setMyFriends(acceptedFriends);
//       }
//     } catch (error) {
//       throw error;
//     }
//   };

//   const submit = () => {
//     const messageToSend = `[${mediaId}, "${mediaType}"]`;
//     sendMessage(messageToSend);
//   };

//   const sendMessage = async (message) => {
//     try {
//       const response = await fetch(`${backendURL}/api/sendMessage`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           authorization: `${token}`,
//         },
//         body: JSON.stringify({
//           message,
//           activeFriend: chosenFriend,
//           isFilm: true,
//           title: title,
//         }),
//       });

//       if (response.status === 200) {
//         setShowFriendsPopUp(false);
//       } else {
//         throw error;
//       }
//     } catch (error) {
//       throw error;
//     }
//   };

//   return (
//     <>
//       <View
//         style={[styles.heartSection, { marginTop: title.length > 18 ? 0 : 20 }]}
//       >
//         {watchlistCount !== 0 && (
//           <TouchableOpacity onPress={heartToggle}>
//             <Icon
//               name={liked ? "bookmark" : "bookmark-o"}
//               size={width > 768 ? 50 : 35}
//               color="white"
//               style={styles.icon}
//             />
//           </TouchableOpacity>
//         )}
//         <TouchableOpacity
//           style={styles.share}
//           onPress={() => {
//             setShowFriendsPopUp(true);
//             getMyFriends();
//           }}
//         >
//           <Share
//             name="share"
//             size={width > 768 ? 50 : 35}
//             style={styles.icon}
//           />
//         </TouchableOpacity>
//       </View>

//       <Modal
//         transparent
//         visible={showWatchlistsPopUp}
//         animationType="slide"
//         onRequestClose={() => setShowWatchlistsPopUp(false)}
//       >
//         <View style={styles.backdrop}>
//           <View style={styles.popupContainer}>
//             <Text style={styles.popupTitle}>Select a Watchlist</Text>
//             <ScrollView
//               horizontal
//               contentContainerStyle={styles.watchlistButtons}
//             >
//               {watchlists.map((list) => (
//                 <TouchableOpacity
//                   key={list}
//                   onPress={() => setCurrentPopUpWatchlist(list)}
//                   style={[
//                     styles.watchlistButton,
//                     currentPopUpWatchlist === list &&
//                       styles.selectedWatchlistButton,
//                   ]}
//                 >
//                   <Text style={styles.watchlistButtonText}>{list}</Text>
//                 </TouchableOpacity>
//               ))}
//             </ScrollView>
//             <View style={styles.popupButtons}>
//               <TouchableOpacity
//                 onPress={() => setShowWatchlistsPopUp(false)}
//                 style={{ borderRadius: 5 }}
//               >
//                 <Text style={styles.cancelButton}>Cancel</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 onPress={addWithMultipleWatchlist}
//                 style={{ borderRadius: 5 }}
//               >
//                 <Text style={styles.submitButton}>Submit</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </Modal>

//       <Modal
//         transparent
//         visible={showFriendsPopUp}
//         animationType="slide"
//         onRequestClose={() => setShowFriendsPopUp(false)}
//       >
//         <View style={styles.backdrop}>
//           <View style={styles.popupContainer}>
//             <Text style={styles.popupTitle}>Select a Friend</Text>
//             <ScrollView contentContainerStyle={styles.watchlistButtons}>
//               {myFriends.map((friend) => (
//                 <TouchableOpacity
//                   key={friend.friendUserName}
//                   onPress={() => setChosenFriend(friend.friendUserName)}
//                   style={[
//                     styles.watchlistButton,
//                     chosenFriend === friend.friendUserName &&
//                       styles.selectedWatchlistButton,
//                   ]}
//                 >
//                   <Text style={styles.watchlistButtonText}>
//                     {friend.friendUserName}
//                   </Text>
//                 </TouchableOpacity>
//               ))}
//             </ScrollView>
//             <View style={styles.popupButtons}>
//               <TouchableOpacity
//                 onPress={() => setShowFriendsPopUp(false)}
//                 style={{ borderRadius: 5 }}
//               >
//                 <Text style={styles.cancelButton}>Cancel</Text>
//               </TouchableOpacity>
//               <TouchableOpacity onPress={submit} style={{ borderRadius: 5 }}>
//                 <Text style={styles.submitButton}>Submit</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// }

// export default WatchListFunctions;

import { useEffect, useState } from "react";
import {
  Dimensions,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  default as Icon,
  default as Share,
} from "react-native-vector-icons/FontAwesome";
import { backendURL } from "../../constants/backendURL";
import { styles } from "./WatchListFunctionStyle";

const { width } = Dimensions.get("window");

function WatchListFunctions({ mediaId, mediaType, title, token }) {
  const [liked, setLiked] = useState(false);
  const [watchlists, setWatchlists] = useState([]);
  const [watchlistCount, setWatchlistCount] = useState(null);
  const [showWatchlistsPopUp, setShowWatchlistsPopUp] = useState(false);
  const [showFriendsPopUp, setShowFriendsPopUp] = useState(false);
  const [myFriends, setMyFriends] = useState([]);
  const [chosenFriend, setChosenFriend] = useState("");
  const [currentPopUpWatchlist, setCurrentPopUpWatchlist] = useState("");

  useEffect(() => {
    if (!token) return; // Hook safely executed unconditionally

    const checkWatchlist = async () => {
      try {
        const response = await fetch(
          `${backendURL}/api/checkWatchlist?mediaId=${mediaId}`,
          {
            headers: {
              "Content-Type": "application/json",
              authorization: `${token}`,
            },
          },
        );
        const data = await response.json();
        setLiked(data.onWatchList);
        setWatchlistCount(data.count);
      } catch (error) {
        console.error("Watchlist check failed:", error);
      }
    };
    checkWatchlist();
  }, [mediaId, token]);

  const addWatchListFilm = async () => {
    if (!token) return;
    try {
      const response = await fetch(
        `${backendURL}/api/addWatchListFilm?mediaId=${mediaId}&type=${mediaType}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        },
      );
      const data = await response.json();

      if (response.status === 201) {
        setLiked(true);
      } else if (response.status === 400) {
        setWatchlists(data.watchlists);
        setShowWatchlistsPopUp(true);
      }
    } catch (error) {
      console.error("Add to watchlist failed:", error);
    }
  };

  const deleteFromWatchList = async () => {
    if (!token) return;
    try {
      const response = await fetch(
        `${backendURL}/api/deletefromWatchList?mediaId=${mediaId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        },
      );
      if (response.status === 200) {
        setLiked(false);
      }
    } catch (error) {
      console.error("Delete from watchlist failed:", error);
    }
  };

  const addWithMultipleWatchlist = async () => {
    if (currentPopUpWatchlist === "" || !token) return;
    try {
      const response = await fetch(
        `${backendURL}/api/addWithMultipleWatchlist?watchlist=${currentPopUpWatchlist}&type=${mediaType}&mediaId=${mediaId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        },
      );
      if (response.status === 201) {
        setShowWatchlistsPopUp(false);
        setLiked(true);
      }
    } catch (error) {
      console.error("Multiple watchlist add failed:", error);
    }
  };

  const getMyFriends = async () => {
    if (!token) return;
    try {
      const response = await fetch(`${backendURL}/api/getMyFriends`, {
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
      });
      const data = await response.json();
      if (response.status === 200) {
        const acceptedFriends = data.MyFriends.filter(
          (friend) => friend.AcceptedRequest,
        );
        setMyFriends(acceptedFriends);
      }
    } catch (error) {
      console.error("Fetch friends failed:", error);
    }
  };

  const sendMessage = async (message) => {
    if (!token) return;
    try {
      const response = await fetch(`${backendURL}/api/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({
          message,
          activeFriend: chosenFriend,
          isFilm: true,
          title: title,
        }),
      });

      if (response.status === 200) {
        setShowFriendsPopUp(false);
      } else {
        console.error("Send message failed with status:", response.status);
      }
    } catch (error) {
      console.error("Send message error:", error);
    }
  };

  const heartToggle = () =>
    liked ? deleteFromWatchList() : addWatchListFilm();
  const submit = () => sendMessage(`[${mediaId}, "${mediaType}"]`);

  return (
    <>
      <View style={styles.heartSection}>
        {watchlistCount !== 0 && (
          <TouchableOpacity onPress={heartToggle} activeOpacity={0.7}>
            <Icon
              name={liked ? "bookmark" : "bookmark-o"}
              size={width > 768 ? 40 : 30} // Scaled down slightly to fit the container better
              color="white"
              style={styles.icon}
            />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={styles.share}
          activeOpacity={0.7}
          onPress={() => {
            setShowFriendsPopUp(true);
            getMyFriends();
          }}
        >
          <Share
            name="share"
            size={width > 768 ? 40 : 30}
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>

      <Modal
        transparent
        visible={showWatchlistsPopUp}
        animationType="fade"
        onRequestClose={() => setShowWatchlistsPopUp(false)}
      >
        <View style={styles.backdrop}>
          <View style={styles.popupContainer}>
            <Text style={styles.popupTitle}>Select a Watchlist</Text>
            <ScrollView
              horizontal
              contentContainerStyle={styles.watchlistButtons}
            >
              {watchlists.map((list) => (
                <TouchableOpacity
                  key={list}
                  onPress={() => setCurrentPopUpWatchlist(list)}
                  style={[
                    styles.watchlistButton,
                    currentPopUpWatchlist === list &&
                      styles.selectedWatchlistButton,
                  ]}
                >
                  <Text style={styles.watchlistButtonText}>{list}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <View style={styles.popupButtons}>
              <TouchableOpacity
                onPress={() => setShowWatchlistsPopUp(false)}
                style={styles.cancelButtonWrapper}
              >
                <Text style={styles.cancelButton}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={addWithMultipleWatchlist}
                style={styles.submitButtonWrapper}
              >
                <Text style={styles.submitButton}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        transparent
        visible={showFriendsPopUp}
        animationType="fade"
        onRequestClose={() => setShowFriendsPopUp(false)}
      >
        <View style={styles.backdrop}>
          <View style={styles.popupContainer}>
            <Text style={styles.popupTitle}>Select a Friend</Text>
            <ScrollView contentContainerStyle={styles.watchlistButtons}>
              {myFriends.map((friend) => (
                <TouchableOpacity
                  key={friend.friendUserName}
                  onPress={() => setChosenFriend(friend.friendUserName)}
                  style={[
                    styles.watchlistButton,
                    chosenFriend === friend.friendUserName &&
                      styles.selectedWatchlistButton,
                  ]}
                >
                  <Text style={styles.watchlistButtonText}>
                    {friend.friendUserName}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <View style={styles.popupButtons}>
              <TouchableOpacity
                onPress={() => setShowFriendsPopUp(false)}
                style={styles.cancelButtonWrapper}
              >
                <Text style={styles.cancelButton}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={submit}
                style={styles.submitButtonWrapper}
              >
                <Text style={styles.submitButton}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

export default WatchListFunctions;
