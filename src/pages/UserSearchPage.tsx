import { useEffect, useMemo, useState } from "react";
import { Pagination } from "../components/Pagination";
import { SearchBar } from "../components/SearchBar";
import { UserList } from "../components/UserList";
import useUser from "../hooks/useUser";
import { getTotalPages, paginate } from "../utils/pagination";

const PAGE_SIZE = 3;

export function UserSearchPage() {
  const { users, error, loading } = useUser();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      return (
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
      );
    });
  }, [users, query]);

  const totalPages = getTotalPages(filteredUsers.length, PAGE_SIZE);
  const pagedUsers = paginate(filteredUsers, page, PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [query]);
  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);
  return (
    <main className="mx-auto max-w-3xl px-5 pb-16 pt-8">
      <header className="mb-6 text-center">
        <h1 className="m-0 mb-2 text-3xl font-semibold text-gray-900">
          User Directory
        </h1>
        <p className="m-0 text-gray-600">Search users from JSONPlaceholder.</p>
      </header>
      <SearchBar value={query} onChange={(value) => setQuery(value)} />
      {loading && (
        <p className="my-3 text-center text-gray-500">Loading users…</p>
      )}
      {error && (
        <p className="my-3 text-center font-medium text-red-600">
          Error: {error}
        </p>
      )}
      {!loading && !error && (
        <>
          <p className="my-3 text-center text-sm text-gray-500">
            Showing {pagedUsers.length} of {filteredUsers.length} user
            {filteredUsers.length === 1 ? "" : "s"}
            {query && ` matching "${query}"`}
          </p>
          <UserList users={pagedUsers} />
          <Pagination
            currentPage={page}
            totalPage={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </main>
  );
}
