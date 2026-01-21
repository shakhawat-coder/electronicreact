import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Define a service using a base URL and expected endpoints
export const electronicsApi = createApi({
  reducerPath: "Electronics",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/" }),
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => "products",
    }),
    searchProducts: builder.query({
      query: (query) => `products/search?q=${encodeURIComponent(query)}`,
      // Only return products whose title matches the query (case-insensitive).
      transformResponse: (response, meta, arg) => {
        const q = (arg || "").toString().trim().toLowerCase();
        if (!q) return [];
        if (!response || !response.products) return [];
        return response.products.filter((p) => {
          return (
            typeof p.title === "string" && p.title.toLowerCase().includes(q)
          );
        });
      },
    }),
    getSingleProduct: builder.query({
      query: (id) => `products/${id}`,
    }),
    getNewArrival: builder.query({
      query: () => "products/category/smartphones?limit=8",
    }),
    getBestSellingProducts: builder.query({
      query: () => "products/category/mobile-accessories?limit=8",
    }),
    getFeaturedProducts: builder.query({
      query: () => "products/category/laptops?limit=8",
    }),
    getAllCategories: builder.query({
      query: () => "products/category-list",
    }),
    getSingleCategoryProducts: builder.query({
      query: (category) => `products/category/${category}`,
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const {
  useGetProductsQuery,
  useSearchProductsQuery,
  useGetSingleProductQuery,
  useGetNewArrivalQuery,
  useGetBestSellingProductsQuery,
  useGetFeaturedProductsQuery,
  useGetAllCategoriesQuery,
  useGetSingleCategoryProductsQuery,
} = electronicsApi;
