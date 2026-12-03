import { useState } from "react";
import useFetchAPi from "./useFetchAPI";

export default function FetchInterface() {
  const { data, loading, error } = useFetchAPi();

  if (loading) {
    return <h2>Loading...</h2>;
  }
  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <>
      <h1>Fetching data from API</h1>
      {/* {JSON.stringify(data, null, 2)} */}
      {data.map((posts) => {
        return (
          <>
            {/* <input type="text" name="" id="" value={state} /> */}

            {/* <button onClick={fetchPosts(state)}>Fetch</button> */}
            <hr />
            <p key={posts.id}> ID: {posts.id}</p>
            <p key={posts.title}>Title: {posts.title}</p>
            <p key={posts.body}> Body: {posts.body}</p>
          </>
        );
      })}
    </>
  );
}

// import { useState } from "react";
// import useFetchAPi from "./useFetchAPI";

// function FetchInterface() {
//   const { data, loading, error } = useFetchAPi();

//   if (loading) {
//     return <h2>Loading...</h2>;
//   }
//   if (error) {
//     return <h2>Error: {error}</h2>;
//   }

//   return (
//     <>
//       <h1>Fetching data from API</h1>
//       {/* {JSON.stringify(data, null, 2)} */}
//       {data.map((posts) => {
//         return (
//           <>
//             <div>
//               <hr />
//               <p key={posts.id}> ID: {posts.id}</p>
//               <p key={posts.title}>Title: {posts.title}</p>
//               <p key={posts.body}> Body: {posts.body}</p>
//             </div>
//           </>
//         );
//       })}
//     </>
//   );
// }

// export default function Show() {
//   const [state, setState] = useState(false);

//   return (
//     <>
//       <button onClick={() => setState((s) => !s)}>Fetch</button>
//       {state && <FetchInterface />}
//     </>
//   );
// }
