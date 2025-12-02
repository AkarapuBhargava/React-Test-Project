import { useState } from "react";
import usePosts from "./hooks/usePosts";

const PostList = () => {
  const [userId, setUserId] = useState<number>();
  const { data, isLoading, error } = usePosts(userId);
  if (error) return <p>{error.message}</p>;
  if (isLoading) return <p> Loading ...</p>;

  return (
    <>
      <select
        className="form-select mb-3"
        onChange={(e) => setUserId(Number(e.target.value))}
      >
        <option value=""></option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>
      <ul className="list-group mb-3">
        {data?.map((p) => (
          <li className="list-group-item" key={p.id}>
            {p.title}
          </li>
        ))}
      </ul>
    </>
  );
};

export default PostList;
