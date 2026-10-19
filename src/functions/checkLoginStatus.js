import * as SecureStore from "expo-secure-store";
import { backendURL } from "../constants/backendURL";

export default async function checkLoginStatus() {
  try {
    const token = await SecureStore.getItemAsync("token");
    if (!token) {
      return false;
    }

    const isValid = await verifyTokenWithServer(token);

    return isValid;
  } catch (error) {
    return false;
  }
}

const verifyTokenWithServer = async (token) => {
  try {
    const response = await fetch(`${backendURL}/api/verifyToken`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });

    const result = await response.json();

    return result.valid;
  } catch (error) {
    return false;
  }
};
