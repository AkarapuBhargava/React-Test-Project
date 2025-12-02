import { useQuery } from "@tanstack/react-query";
import axios from "axios";

interface Posts {
  userId: number;
  id: number;
  title: string;
}

const usePosts = (userId:number|undefined) => {
  return useQuery<Posts[]>({
    queryKey: userId ? ["users", userId, "posts"] : ["posts"],
    // queryKey: ["posts"],
    queryFn: () => {
      return axios
        .get<Posts[]>("https://jsonplaceholder.typicode.com/posts", {
          params: {userId},
        })
        .then((res) => res.data);
    },
    staleTime: 100_000,
  });
};

export default usePosts;





