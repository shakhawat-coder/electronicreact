import React from "react";
import { useSearchProductsQuery } from "../../Features/Api/Elecronics.Api";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../../components/commonComponents/ProductCard";

const Search = () => {
  const query = useSearchParams()[0].get("q") || "";
  const trimmed = query.toString().trim();

  // don't run the query unless the trimmed search term has at least 3 characters
  const { data, error, isLoading } = useSearchProductsQuery(query, {
    skip: trimmed.length < 3,
  });

  // transformResponse on the API returns an array of products.
  // But keep compatibility if the response is still shaped like { products: [...] }.
  const products = Array.isArray(data) ? data : data?.products || [];

  return (
    <div className="container mx-auto my-10 px-3">
      <h2 className="text-2xl font-bold mb-6">Search Results for "{query}"</h2>

      {trimmed === "" && (
        <p className="text-gray-600">Please enter a search term to find products.</p>
      )}

      {trimmed !== "" && trimmed.length < 3 && (
        <p className="text-gray-600">Type at least 3 characters to start searching.</p>
      )}

      {isLoading && <p>Loading...</p>}

      {error && (
        <p className="text-red-600">An error occurred while searching.</p>
      )}

      {!isLoading && !error && trimmed.length >= 3 && (
        <div>
          {products.length === 0 ? (
            <p className="text-gray-600">No products found for "{query}".</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;
