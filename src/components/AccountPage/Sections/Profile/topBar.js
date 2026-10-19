import { ScrollView, Text, View } from "react-native";
import ProfilePicture from "../../../../functions/ProfilePicture";
import { globalStyles } from "../../../../GlobalStyles";
import styles from "./topBarStyles";

function TopBar({ personData }) {
  if (!personData) return null;

  // Safe date formatter (MM/YYYY)
  const formatJoinedDate = (dateString) => {
    if (typeof dateString === "string" && dateString.length >= 7) {
      const year = dateString.slice(0, 4);
      const month = dateString.slice(5, 7);
      return `${month}/${year}`;
    }
    return "N/A";
  };

  const year = formatJoinedDate(personData?.joined);

  return (
    <View style={styles.navBar}>
      {/* Left side: Profile Picture & User Info */}
      <View style={styles.profName}>
        <ProfilePicture
          user={personData}
          fontSize={32 * globalStyles.largeScreenUpscale}
          HEIGHT={58 * globalStyles.largeScreenUpscale}
        />

        <View style={styles.userDetails}>
          <Text style={styles.nameText} numberOfLines={1}>
            {personData?.friendUserName}
          </Text>

          <View style={styles.followingContainer}>
            <View style={styles.statGroup}>
              <Text style={styles.followNumber}>
                {personData.friendsNumber ?? 0}
              </Text>
              <Text style={styles.followText}>Following</Text>
            </View>

            <View style={styles.statGroup}>
              <Text style={styles.followNumber}>
                {personData.followersNumber ?? 0}
              </Text>
              <Text style={styles.followText}>
                {personData.followersNumber === 1 ? "Follower" : "Followers"}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Right side: Scrollable Stats */}
      <View style={styles.navBarStatsContainer}>
        <ScrollView
          contentContainerStyle={styles.navBarStats}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
        >
          <View style={[styles.navBarStat, {alignItems: 'flex-end'}]}>
            <Text style={styles.statNumber}>{personData.NoReviews ?? 0}</Text>
            <Text style={styles.statLabel}>Ratings</Text>
          </View>

          <View style={[styles.navBarStat, {alignItems: 'flex-end'}]}>
            <Text style={[styles.statNumber, styles.yearNumber]}>{year}</Text>
            <Text style={styles.statLabel}>Joined</Text>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

export default TopBar;