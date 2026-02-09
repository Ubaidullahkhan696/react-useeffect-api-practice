import React, { useEffect, useState } from "react";

const api_url = "https://jsonplaceholder.typicode.com/posts";

export default function GetData() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setTimeout(() => {
      fetch(api_url)
        .then((respose) => {
          return respose.json();
        })
        .then((daa) => {
          return setData(daa);
        })
        .catch((e) => {
          return setError(e);
        })
        .finally(() => {
          setLoading(false);
        });
    }, [3000]);
  }, []);

  if (loading) {
    return <h1>loading......</h1>;
  }

  if (error) {
    return <div>error occured</div>;
  }

  if (!data) {
    return <div>no data</div>;
  }

  return (
    <div>
      {data.map((item) => (
        <h5 key={item.id}>{item.title}</h5>
      ))}
    </div>
  );
}
