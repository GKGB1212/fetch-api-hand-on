interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeHolder?: string;
}

export function SearchBar({
  value,
  onChange,
  placeHolder = "Search Users...",
}: SearchBarProps) {
  return (
    <div className="mb-4">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeHolder}
        aria-label="Search user"
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
      />
    </div>
  );
}
