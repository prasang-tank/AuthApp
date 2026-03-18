"use client";
import { FaCartArrowDown } from "react-icons/fa";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import axios from "axios";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CardApi() {
  const [products, setProducts] = useState([]);

  const getProducts = () => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        console.log("Data", res.data);
        setProducts(res.data);
      })
      .catch((error) => {
        console.log("Something went wrong");
      });
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="mb-4 grid gap-4 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => {
        return (
          <Link href={`/newCardApi/${product.id}`}>
            <Card className="cursor-pointer" key={product.id}>
              <div className="flex flex-col justify-center items-center">
                <img className="w-auto h-60" src={product.image} alt="image" />
              </div>

              <CardHeader>
                <CardTitle
                  className="flex justify-center text-center 
               ">
                  {product.title}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-lg font-light text-center">
                  {product.category}
                </p>
                <p></p>
              </CardContent>
              <CardFooter>
                <div className="flex justify-between w-full items-center ">
                  <div>
                    <p>${product.price}</p>
                  </div>
                  <div>
                    <Button className="bg-indigo-700">
                      {" "}
                      <FaCartArrowDown />
                      Add to cart
                    </Button>
                  </div>
                </div>
              </CardFooter>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
