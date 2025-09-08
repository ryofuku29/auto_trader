import useSWR from "swr";

type User = {
    id: number;
    username: string;
    email: string;
    name: string;
  };

const fetcher = async (url: string): Promise<User> => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
    return res.json();
  };

export const useUser = (id: number) => {
    const { data, error, isLoading, mutate } = useSWR<User>(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        fetcher
    );
    return {
        user: data,
        isLoading,
        error,
        mutate,
    }
}