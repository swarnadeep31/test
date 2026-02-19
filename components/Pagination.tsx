"use client";

import Image from "next/image";

import { useEffect, useState } from "react";
import { Card, CardDescription, CardFooter } from "./ui/card";
import { MoveLeft, MoveRight } from "lucide-react";
import { Button } from "./ui/button";

type Products = {
  id: number;
  title: string;
  thumbnail: string;
};

type ProductCard = {
  image: string;
  title: string;
};

const ProductCard = ({ image, title }: ProductCard) => {
  return (
    <div className="flex p-4">
      <Card className="w-full max-w-sm hover:shadow-lg transition-shadow duration-300">
        <CardDescription className="flex items-center justify-center p-4">
          <Image
            src={image}
            alt={title}
            width={200}
            height={200}
            className="rounded-lg object-contain"
            unoptimized
          />
        </CardDescription>
        <CardFooter className="font-semibold text-center">{title}</CardFooter>
      </Card>
    </div>
  );
};

const PAGE_SIZE = 10;

export default function Pagination() {
  const [products, setProducts] = useState<Products[]>([]);
  const [currentPage, setCurrentPage] = useState(0);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("https://dummyjson.com/products?limit=500");

        if (!res.ok) {
          throw new Error("Failed to festch products");
        }

        const json = await res.json();
        setProducts(json.products);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const totalProducts = products.length;
  const numberOfPages = Math.ceil(totalProducts / PAGE_SIZE);
  const start = currentPage * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  const handlePageChange = (n: number) => {
    setCurrentPage(n);
  };

  const goToNextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };
  const goToPrevPage = () => {
    setCurrentPage((prev) => prev - 1);
  };

  if (loading) {
    return <h1 className="text-center p-6">Loading products....</h1>;
  }

  if (error) {
    return <h1 className="text-center text-red-500 p-6">{error}</h1>;
  }

  if (!products.length) {
    return <h1 className="text-center p-6">No Product Found</h1>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold flex items-center justify-center p-4">
        Pagination
      </h1>
      <div className="">
        <div className="flex items-center justify-center">
          <Button
            className="cursor-pointer"
            onClick={() => goToPrevPage()}
            disabled={currentPage === 0}>
            <MoveLeft />
          </Button>
          {[...Array(numberOfPages).keys()].map((n) => (
            <div
              className={`p-1 m-0.5 border-2 cursor-pointer ${n === currentPage ? "bg-blue-600": ""} `}
              key={n}
              onClick={() => handlePageChange(n)}>
              {n}
            </div>
          ))}
          <Button
            className="cursor-pointer"
            onClick={() => goToNextPage()}
            disabled={currentPage === numberOfPages - 1}>
            <MoveRight />
          </Button>
        </div>{" "}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  p-6">
          {products.slice(start, end).map((p) => (
            <ProductCard key={p.id} image={p.thumbnail} title={p.title} />
          ))}
        </div>
      </div>
    </div>
  );
}
