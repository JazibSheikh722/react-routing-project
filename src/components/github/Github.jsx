import React from "react";
import { useLoaderData } from "react-router-dom";

const github = () => {
  const data = useLoaderData();
  return (
    <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl">
      github followers:{data.followers}
      <img src={data.avatar_url} alt="" width={300} />
    </div>
  );
};

export default github;

export const githubinfoloader = async () => {
  const response = await fetch("https://api.github.com/users/hiteshchoudhary");
  return response.json();
};
