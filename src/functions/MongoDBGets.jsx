import { backendURL } from "../constants/backendURL";

export async function getFilmRatings(mediaId) {
  try {
    const response = await fetch(`${backendURL}/api/getFilmRatings`, {
      method: "GET",
      headers: {
        authorization: `${mediaId}`,
      },
    });

    if (!response.ok) {
      const ratings = {
        Rating: null,
        NumberReviews: 0,
        Acting: null,
        Story: null,
        SortedDescriptions: null,
      };
      return ratings;
    }

    const data = await response.json();
    const rating = Math.round(data.Rating * 20);

    const ratings = {
      Rating: rating,
      NumberReviews: data.NumberReviews,
      Acting: data.Acting,
      Story: data.Story,
      SortedDescriptions: data.sortedDescriptions,
    };

    return ratings;
  } catch (error) {
    throw error;
  }
}
