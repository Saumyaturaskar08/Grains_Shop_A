// import ProductStats from "./common/ProductStats";

// import ProductFilters from "./common/ProductFilters";

// import ProductTable from "./common/ProductTable";

// function Products() {
//   return (
//     <div className="space-y-6">

//       {/* PAGE HEADER */}
//       <div>

//         <h1 className="text-3xl font-bold text-stone-800">
//           Products
//         </h1>

//         <p className="text-stone-500 mt-2">
//           Manage all grain shop products
//         </p>

//       </div>

//       {/* STATS */}
//       <ProductStats />

//       {/* FILTERS */}
//       <ProductFilters />

//       {/* TABLE */}
//       <ProductTable />

//     </div>
//   );
// }

// export default Products;

import { useState } from "react";

import ProductStats from "./common/ProductStats";

import ProductFilters from "./common/ProductFilters";

import ProductTable from "./common/ProductTable";

import { productsData } from "./data/productsData";

import PageHeader from "../../components/ui/pageheader/PageHeader";

function Products() {

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All Categories");

  const [status, setStatus] =
    useState("All Status");

  const [sort, setSort] =
    useState("Newest");

  /* FILTER PRODUCTS */
  let filteredProducts =
    [...productsData];

  /* SEARCH */
  filteredProducts =
    filteredProducts.filter(
      (product) =>
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  /* CATEGORY */
  if (
    category !==
    "All Categories"
  ) {
    filteredProducts =
      filteredProducts.filter(
        (product) =>
          product.category ===
          category
      );
  }

  /* STATUS */
  if (
    status !== "All Status"
  ) {
    filteredProducts =
      filteredProducts.filter(
        (product) =>
          product.status ===
          status
      );
  }

  /* SORT */
  if (sort === "Price Low") {

    filteredProducts.sort(
      (a, b) =>
        a.price - b.price
    );

  } else if (
    sort === "Price High"
  ) {

    filteredProducts.sort(
      (a, b) =>
        b.price - a.price
    );

  } else if (
    sort === "Stock Low"
  ) {

    filteredProducts.sort(
      (a, b) =>
        a.stock - b.stock
    );
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>

        <PageHeader
  title="Products"
  subtitle="Manage all grain shop products"
/>

      </div>

      {/* STATS */}
      <ProductStats />

      {/* FILTERS */}
      <ProductFilters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        status={status}
        setStatus={setStatus}
        sort={sort}
        setSort={setSort}
      />

      {/* TABLE */}
      <ProductTable
        products={
          filteredProducts
        }
      />

    </div>
  );
}

export default Products;