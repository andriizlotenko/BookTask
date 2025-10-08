export default function SearchInput({ searchTerm, setSearchTerm }) {
  return (
    <input
      placeholder="Search..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={{ marginBottom: "10px", width: "200px" }}
    />
  );
}
