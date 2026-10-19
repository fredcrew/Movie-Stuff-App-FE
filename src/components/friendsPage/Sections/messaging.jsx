import CryptoJS from "crypto-js";
import { LinearGradient } from "expo-linear-gradient";
import * as SecureStore from "expo-secure-store";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { backendURL } from "../../../BackendURL";
import { globalStyles } from "../../../GlobalStyles";
import MovieCard from "../../MovieCard/MovieCard";
import { styles } from "./messagingStyles";
import ReportUserModal from "./ReportUser";

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const key = "4f067e610cee818befbe5b94f16777df3215b302ca90eafd8ab6938b96ce06a9";

function Messaging({ navigation, route }) {
  const { activeFriend } = route.params;

  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([]);
  const [userId, setUserId] = useState("");
  const [showReport, setShowReport] = useState(false);
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={() => setShowReport(true)}
          style={{ marginRight: 15 }}
        >
          <Ionicons name="flag-outline" size={24} color="#fff" />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        scrollToBottom();
      },
    );

    return () => {
      keyboardDidShowListener.remove();
    };
  }, []);

  const submit = () => {
    if (inputValue !== "") {
      const filmInfoArray = extractFilmInfoArray(inputValue);
      const messageToSend = filmInfoArray
        ? JSON.stringify(filmInfoArray)
        : inputValue;

      sendMessage(messageToSend);
    }
  };

  const extractFilmInfoArray = (message) => {
    const filmInfoMatch = message.match(/(movie|tv):(\d+)/);
    return filmInfoMatch ? [filmInfoMatch[2], filmInfoMatch[1]] : null;
  };

  const fetchFilmDetails = async (type, filmId) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/${type}/${filmId}?api_key=${apiKey}`,
      );
      if (response.ok) {
        const filmDetails = await response.json();
        filmDetails.type = type;
        return filmDetails;
      } else {
        return null;
      }
    } catch (error) {
      return null;
    }
  };

  const sendMessage = async (message) => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(`${backendURL}/api/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({
          message: message,
          activeFriend: activeFriend.friendUserName,
          isFilm: false,
        }),
      });

      if (response.status === 200) {
        getMessages();
        setInputValue("");
      } else if (response.status === 400) {
        Alert.alert("This content contains harmful or hateful speech.");
      } else {
        Alert.alert("Error occured. Please try again later.");
      }
    } catch (error) {
      Alert.alert("Error occured. Please try again later.");
    }
  };

  const getMessages = useCallback(async () => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(
        `${backendURL}/api/getMessages?activeFriend=${activeFriend.friendUserName}`,
        {
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        },
      );

      if (response.status === 200) {
        const data = await response.json();

        const decryptedMessages = await Promise.all(
          data.message.map(async (message) => {
            const decryptedMessage = CryptoJS.AES.decrypt(
              message.Message,
              key,
            ).toString(CryptoJS.enc.Utf8);

            let filmDetails = null;
            let messageContent = decryptedMessage;

            try {
              if (
                decryptedMessage.trim().startsWith("[") &&
                decryptedMessage.trim().endsWith("]")
              ) {
                const parsedMessage = JSON.parse(decryptedMessage);
                if (
                  Array.isArray(parsedMessage) &&
                  parsedMessage.length === 2 &&
                  typeof parsedMessage[0] === "number" &&
                  typeof parsedMessage[1] === "string"
                ) {
                  const [filmId, type] = parsedMessage;
                  filmDetails = await fetchFilmDetails(type, filmId);
                  messageContent = "";
                }
              }
            } catch (error) {
              throw error;
            } finally {
              setLoading(false);
            }

            return {
              Sender: message.Sender,
              Message: messageContent,
              FilmDetails: filmDetails,
            };
          }),
        );

        setMessages(decryptedMessages);

        setUserId(data.UserID);
        scrollToBottom();
      } else {
        return;
      }
    } catch (error) {}
  }, [activeFriend]);

  useEffect(() => {
    if (activeFriend) {
      getMessages();
    }
  }, [activeFriend, getMessages]);

  const scrollableDivRef = useRef(null);

  const scrollToBottom = () => {
    if (scrollableDivRef.current) {
      setTimeout(() => {
        scrollableDivRef.current.scrollToEnd({ animated: false });
      }, 0);
    }
  };

  const handleReport = async (reason) => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(`${backendURL}/api/reportUser`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({ userName: activeFriend.friendUserName, reason }),
      });

      if (response.status === 201) {
        Alert.alert("User has been reported.");
      } else if (response.status === 400) {
        Alert.alert("You have already reported this user.");
      } else {
        Alert.alert("Error has occured. Please try again later");
      }
    } catch (error) {
      Alert.alert("Error has occured. Please try again later");
    }
  };

  if (loading) {
    return;
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : null}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <View style={styles.container}>
        <ScrollView
          ref={scrollableDivRef}
          contentContainerStyle={styles.messagesContainer}
          style={styles.messagesScroll}
          scrollEnabled={messages.length > 0}
          onContentSizeChange={() =>
            scrollableDivRef.current?.scrollToEnd({ animated: true })
          }
        >
          {messages.length > 0 ? (
            messages.map((message, index) => (
              <View
                key={index}
                style={[
                  styles.message,
                  message.Sender === userId
                    ? styles.messageRight
                    : styles.messageLeft,
                  {
                    backgroundColor: message.FilmDetails
                      ? "transparent"
                      : message.Sender === userId
                        ? "darkorchid"
                        : "darksalmon",
                  },
                ]}
              >
                <Text style={styles.messageText}>
                  {message.FilmDetails ? "" : message.Message}
                </Text>
                {message.FilmDetails && (
                  <MovieCard
                    title={message.FilmDetails.title}
                    posterPath={message.FilmDetails.poster_path}
                    id={message.FilmDetails.id}
                    overview={message.FilmDetails.overview}
                    voteAverage={message.FilmDetails.vote_average}
                    voteCount={message.FilmDetails.vote_count}
                    imgURL="https://image.tmdb.org/t/p/w300"
                    mediaType={message.FilmDetails.type}
                    YTRANSFORM={-10 * globalStyles.largeScreenUpscale}
                  />
                )}
              </View>
            ))
          ) : (
            <View style={styles.newConversationView}>
              <LinearGradient
                colors={["rgba(255,255,255,0.05)", "rgba(255,255,255,0.02)"]}
                style={styles.gradientBackground}
              >
                <Text style={styles.newConversationText}>
                  Send a message to start a new conversation or send a film on
                  the film page
                </Text>
              </LinearGradient>
            </View>
          )}
        </ScrollView>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Message..."
            value={inputValue}
            onChangeText={setInputValue}
            onSubmitEditing={submit}
          />
          <TouchableOpacity style={styles.button} onPress={submit}>
            <Ionicons
              name="send-outline"
              color="white"
              style={styles.sendButton}
            />
          </TouchableOpacity>
        </View>
      </View>
      <ReportUserModal
        visible={showReport}
        onClose={() => setShowReport(false)}
        onReport={(reason) => handleReport(reason)}
        friendUserName={activeFriend.friendUserName}
      />
    </KeyboardAvoidingView>
  );
}

export default Messaging;
