"use client"

import { useState } from "react"
import SelectControl from "@/components/select-control"
import ProductCard from "@/components/product-card"
import { SelectOption } from "@/types"

type Product = {
  id: number
  name: string
  price: number
  category: string
}

const products: Product[] = [
  { id: 1, name: "Laptop", price: 999.99, category: "electronics" },
  { id: 2, name: "Smartphone", price: 699.99, category: "electronics" },
  { id: 3, name: "T-Shirt", price: 19.99, category: "clothing" },
  { id: 4, name: "Jeans", price: 49.99, category: "clothing" },
]

const categoryOptions: SelectOption[] = [
  { value: "all", label: "All Products" },
  { value: "electronics", label: "Electronics" },
  { value: "clothing", label: "Clothing" },
]

const sortOptions: SelectOption[] = [
  { value: "default", label: "Default" },
  { value: "low-high", label: "Price: Low to High" },
  { value: "high-low", label: "Price: High to Low" },
]

export default function Home() {
  const [filterCategory, setFilterCategory] = useState("all")
  const [sortBy, setSortBy] = useState("default")

  const filteredProducts = products
    .filter((product) =>
      filterCategory === "all"
        ? true
        : product.category === filterCategory
    )
    .sort((a, b) => {
      if (sortBy === "low-high") return a.price - b.price
      if (sortBy === "high-low") return b.price - a.price
      return 0
    })

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap gap-6">
          <SelectControl
            selectLabel="Category:"
            value={filterCategory}
            onValueChange={setFilterCategory}
            options={categoryOptions}
            groupLabel="Filter by category"
            placeholder="Select category"
          />

          <SelectControl
            selectLabel="Sort By:"
            value={sortBy}
            onValueChange={setSortBy}
            options={sortOptions}
            groupLabel="Sort options"
            placeholder="Select sorting"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              category={product.category}
            />
          ))}
        </div>
      </div>
    </main>
  )
}
