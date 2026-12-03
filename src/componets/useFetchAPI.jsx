import { useState, useEffect } from "react";

export default function useFetchAPi() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!response.ok){
            throw new Error("Failed to fetch")
        }
        const results = await response.json();
        console.log(results);
        
        setData(results);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  return {data,loading,error}
}
