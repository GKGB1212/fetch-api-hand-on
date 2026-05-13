import type { User } from "../types/user";

interface UserListProps {
  users: User[];
}
export function UserList({ users }: UserListProps) {
  if (users.length === 0) {
    return <p className="py-8 text-center text-gray-500">No users found.</p>;
  }
  return (
    <ul className="mb-5 grid list-none gap-3 p-0">
      {users.map((user) => (
        <li
          key={user.id}
          className="rounded-xl border border-gray-200 bg-white p-4 text-left shadow-sm"
        >
          <div className="mb-2.5 flex flex-wrap items-baseline gap-2.5">
            <h3 className="m-0 text-lg font-semibold text-gray-900">
              {user.name}
            </h3>
            <span className="text-sm text-indigo-500">@{user.username}</span>
          </div>
          <dl className="m-0 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-2">
            <div className="flex flex-col">
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Email
              </dt>
              <dd className="mt-0.5">
                <a
                  href={`mailto:${user.email}`}
                  className="text-indigo-600 hover:underline"
                >
                  {user.email}
                </a>
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Phone
              </dt>
              <dd className="mt-0.5 text-gray-800">{user.phone}</dd>
            </div>
            <div className="flex flex-col">
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Website
              </dt>
              <dd className="mt-0.5">
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-600 hover:underline"
                >
                  {user.website}
                </a>
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Company
              </dt>
              <dd className="mt-0.5 text-gray-800">{user.company.name}</dd>
            </div>
            <div className="flex flex-col">
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                City
              </dt>
              <dd className="mt-0.5 text-gray-800">{user.address.city}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}
