import { Platform, StyleSheet } from "react-native";

const styles = StyleSheet.create({
  topSection: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderRadius: 30, // Full rounded pill shape
    marginHorizontal: 10,
    marginTop: Platform.OS === "android" ? 40 : 5,
    overflow: "hidden",
    // Adds a very subtle border to define the glass edges
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    backgroundColor: "rgba(0,0,0,0.3)",
  },

  // Toggle Button
  toggleButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "teal", // Instantly brands the active button
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 10,
  },
  toggleButtonWide: {
    paddingHorizontal: 30,
  },
  toggleButtonText: {
    color: "white",
    fontSize: 15,
    fontWeight: "700",
  },

  // Animated pill search
  searchAnimated: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)", // Translucent grey instead of solid
    borderRadius: 25,
    overflow: "hidden",
    height: 42,
  },
  searchCollapsed: {
    marginLeft: "auto",
    justifyContent: "center",
  },
  searchExpanded: {
    marginLeft: "auto",
    paddingHorizontal: 12,
  },
  iconOnlyButton: {
    width: 42,
    height: 42,
    justifyContent: "center",
    alignItems: "center",
  },
  searchIconExpanded: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: "white",
    fontSize: 15,
    paddingVertical: 0,
    height: "100%",
  },
  closeButton: {
    paddingLeft: 5,
  },

  // Dropdown container
  dropdown: {
    position: "absolute",
    top: 65, // Adjusted to sit nicely below the new pill
    right: 15,
    width: 240,
    borderRadius: 16,
    overflow: "hidden",
    borderColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    backgroundColor: "rgba(20,20,20,0.7)",
  },

  // Dropdown item
  dropdownItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
  },
  dropdownText: {
    color: "white",
    fontSize: 14,
    flex: 1,
    marginRight: 10,
    fontWeight: "500",
  },
  addButton: {
    backgroundColor: "teal",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  addedButton: {
    backgroundColor: "rgba(255,255,255,0.2)", // Grays out when added
  },
  addButtonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 13,
  },
});

export default styles;
