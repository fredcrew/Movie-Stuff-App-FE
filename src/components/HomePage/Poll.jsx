import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { backendURL } from "../../constants/backendURL";
import { getActivePoll } from "./polls";
import styles from "./pollStyles";

const colors = [
  "#ADD8E6",
  "#FFA07A",
  "darkkhaki",
  "cadetblue",
  "teal",
  "green",
];

const WeeklyPoll = () => {
  const [poll, setPoll] = useState(null);
  const [results, setResults] = useState(null);
  const [totalVotes, setTotalVotes] = useState(false);

  useEffect(() => {
    async function fetchPoll() {
      const activePoll = await getActivePoll();
      setPoll(activePoll);
    }
    fetchPoll();
  }, []);

  const handleVote = async (index) => {
    const response = await fetch(`${backendURL}/api/votePoll?index=${index}`, {
      method: "POST",
    });

    if (response.status === 200) {
      const data = await response.json();
      const sum = data.poll.reduce(
        (accumulator, currentValue) => accumulator + currentValue,
        0,
      );

      setTotalVotes(sum);
      setResults(data.poll);
    }
  };

  if (!poll) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.subtitle}>Movie Stuff Weekly Poll</Text>
      <Text style={styles.question}>{poll.question}</Text>
      <View style={styles.answersWrapper}>
        {poll.options.map((option, index) => (
          <View key={index} style={styles.answer}>
            <TouchableOpacity
              onPress={() => handleVote(index)}
              disabled={!!results}
              style={[
                styles.answerTouchable,
                { backgroundColor: colors[index % colors.length] },
              ]}
            >
              <Text style={styles.answerText}>{option.text}</Text>
            </TouchableOpacity>
            {results && (
              <View
                style={[
                  styles.resultBar,
                  { width: (results[index] / totalVotes) * 100 + "%" },
                ]}
              >
                <Text style={styles.resultText}>
                  {" "}
                  {((results[index] / totalVotes) * 100).toFixed(0)}%
                </Text>
              </View>
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

export default WeeklyPoll;
