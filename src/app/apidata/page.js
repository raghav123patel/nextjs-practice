import axios from "axios";
const getPosts = async() => {
    const response = await axios.get("https://dummyjson.com/posts");
    const results = response.data;
    console.log(results);
    return results;
}
  
const getComments = async() => {
    const res = await axios.get("https://dummyjson.com/comments");
    const result = res.data;
    console.log(result);
    return result;     
}

export default async function Page() {
        const [postsData, commentData] = await Promise.all([
        getPosts(),
        getComments(),
      ]);

      return (
        <div>
          <h1>Welcome, {postsData.posts[0].title}</h1> 
          <h2>Your Posts:</h2>  
          <ul>
            {commentData.comments.map((item, index) => (
                <li key={index}>{item.body}</li>         
            ))}
          </ul>         
        </div>     
        
      );
} 