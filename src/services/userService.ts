import type { User } from "../types/user";

const API_URL = "https://jsonplaceholder.typicode.com/users";
export async function fetchUser(signal: AbortSignal): Promise<User[]> {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Error fetching ${response.status} ${response.statusText}`);
  }
  return response.json();
}
