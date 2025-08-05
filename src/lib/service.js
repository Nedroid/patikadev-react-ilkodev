import axios from "axios";

export default async function getData(userId) {
  try {
    if (typeof userId !== "number") {
      throw new Error("userId must be a number");
    }

    const userUrl = `https://jsonplaceholder.typicode.com/users/${userId}`;
    const postsUrl = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`;

    const [userResponse, postsResponse] = await Promise.all([
      axios.get(userUrl),
      axios.get(postsUrl)
    ]);

    const user = userResponse.data;
    const posts = postsResponse.data;

    return {
      user,
      posts
    };
  } catch (error) {
    console.error("Veri alınırken hata oluştu:", error.message);
    throw error;
  }
}
