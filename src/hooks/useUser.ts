import { useEffect, useState } from "react";
import { fetchUser } from "../services/userService";
import { type User } from "../types/user";

export default function useUser() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetchUser(controller.signal)
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name == "AbortError") return;
        setError(error instanceof Error ? error.message : "Unknown Error");
        setLoading(false);
      });
  }, []);
  return { users, loading, error };
}
