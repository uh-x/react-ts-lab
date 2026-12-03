interface Props {
  onSearch: (city: string) => void;
}

export default function SearchBar({
  onSearch
}: Props) {
  const [value, setValue] = useState("");

  return (
    <div>
      <input
        value={value}
        placeholder="Search city..."
        onChange={e => setValue(e.target.value)}
      />

      <button
        onClick={() => onSearch(value)}
      >
        Search
      </button>
    </div>
  );
}