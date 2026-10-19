function formatCreatedAt(createdAt) {
  const date = new Date(createdAt);
  const now = new Date();

  const isSameDay = (d1, d2) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  const isToday = isSameDay(date, now);

  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = isSameDay(date, yesterday);

  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(now.getDate() - 7);

  if (isToday) {
    // HH:mm
    return `${date.getHours().toString().padStart(2, "0")}:${date
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;
  } else if (isYesterday) {
    return "Yesterday";
  } else if (date > oneWeekAgo) {
    // Weekday name
    return date.toLocaleDateString("en-GB", { weekday: "long" });
  } else {
    // dd/mm/yyyy
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }
}

export default formatCreatedAt;
