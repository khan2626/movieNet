import react, { useCallback, useEffect } from "react";
import { useState } from "react";

export const useFetch = (fetchFunction, autoFetch = true) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetchFunction({ query: "" });
      setMovies(res);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error("failed to to fetch data")
      );
      console.log("error in useFetch:", err.message);
    } finally {
      setLoading(false);
    }
  }, [fetchFunction]);
  const reset = () => {
    setError(null);
    setMovies([]);
    setLoading(false);
  };

  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [autoFetch]);

  return { movies, loading, error, fetchData, autoFetch, reset };
};
// import React, { useEffect, useState, useCallback } from "react";

// export const useFetch = (fetchFunction, autoFetch = true) => {
//   const [movies, setMovies] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // ✅ Use useCallback to prevent function recreation on each render
//   const fetchData = useCallback(async () => {
//     try {
//       setLoading(true);
//       const res = await fetchFunction({ query: "" });

//       // ✅ You might want to check if res is an array
//       // before directly setting it as "movies"
//       setMovies(res);
//     } catch (err) {
//       setError(err instanceof Error ? err : new Error("Failed to fetch data"));
//       console.error("Error in useFetch:", err);
//     } finally {
//       setLoading(false);
//     }
//   }, [fetchFunction]);

//   // ❌ Typo: setMovie → ✅ setMovies
//   const reset = () => {
//     setError(null);
//     setMovies([]);
//     setLoading(false);
//   };

//   // ✅ Trigger auto fetch only once or when autoFetch changes
//   useEffect(() => {
//     if (autoFetch) {
//       fetchData();
//     }
//   }, [autoFetch, fetchData]);

//   // ✅ Return only the values that are useful
//   return { movies, loading, error, fetchData, reset };
// };
