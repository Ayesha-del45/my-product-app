const SearchBar = ({ setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search products..."
      onChange={(e) => setSearch(e.target.value)}
    />
  );
};

export default SearchBar;