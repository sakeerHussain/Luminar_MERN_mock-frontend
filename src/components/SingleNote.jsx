import React, { useEffect, useState } from "react";
import { getTasks } from "../services/allApi";

const SingleNote = () => {
  useEffect(() => {
    const fetchTask = async () => {
      let apiResponse = await getTasks();
      setTask(apiResponse.data);
      console.log(task);
    };
  }, []);
  const [task, setTask] = useState();

  return (
    <>
      <div className="bg-white shadow p-4 rounded-2xl border border-gray-200">
        <h2 className="font-semibold text-lg text-gray-800 mb-1">note title</h2>
        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-md">
          category
        </span>
        <p className="text-gray-600 mt-2 text-sm">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Placeat
          numquam error voluptates natus cumque voluptatem nam quis asperiores
          atque tenetur ex obcaecati dolore molestiae quos, explicabo, provident
          repellat dicta doloribus. Soluta, repudiandae aperiam mollitia
          recusandae facere voluptates fugit ducimus voluptate asperiores eum
          totam molestiae minus natus expedita sapiente in neque, consequuntur
          sit velit? Quisquam maxime amet cum iure dolorem minus. Voluptatem
          deserunt eum pariatur nihil, doloribus praesentium vel! Fuga suscipit
          perspiciatis iusto quia? Excepturi perspiciatis aliquid, cupiditate
          commodi eius, nisi molestiae fugit accusantium quasi nesciunt adipisci
          quod voluptates iure quas?
        </p>
      </div>
    </>
  );
};

export default SingleNote;
