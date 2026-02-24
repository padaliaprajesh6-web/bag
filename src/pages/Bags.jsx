import bags from "../data/bagsData";
import ProductCard from "../components/ProductCard";

export default function Bags({ searchTerm }) {
  const filteredBags = bags.filter(
    (bag) =>
      bag.name &&
      bag.name.toLowerCase().includes((searchTerm || "").toLowerCase())
  );

  // Function to highlight matching text
  const highlightMatch = (name) => {
    if (!searchTerm) return name;
    const regex = new RegExp(`(${searchTerm})`, "gi");
    return name.split(regex).map((part, index) =>
      regex.test(part) ? (
        <span key={index} style={{ backgroundColor: "yellow" }}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div className="bags-grid">
      {filteredBags.length > 0 ? (
        filteredBags.map((bag) => (
          <ProductCard
            key={bag.id}
            bag={{ ...bag, name: highlightMatch(bag.name) }}
          />
        ))
      ) : (
        <p style={{ textAlign: "center" }}>No bags found!</p>
      )}
    </div>
  );
}