"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function UpdateProduct() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState(null);
  const [previews, setPreviews] = useState([]);
  const [editing, setEditing] = useState(false);
  const [search, setSearch] = useState("");

  // ================= FETCH (ALL + SEARCH) =================
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const url = search.trim()
          ? `http://localhost:8000/api/products/search?q=${search}`
          : `http://localhost:8000/api/products`;

        const res = await fetch(url);
        const data = await res.json();

        setProducts(data.data || []);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProducts();
  }, [search]);

  // ================= OPEN PRODUCT =================
  const openProduct = (item) => {
    setProduct(item);
    setSearch("");
    setEditing(false);
    setPreviews([]);
  };

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "images") {
      const filesArr = Array.from(files);

      setProduct({
        ...product,
        images: filesArr,
      });

      setPreviews(filesArr.map((file) => URL.createObjectURL(file)));
    } else {
      setProduct({
        ...product,
        [name]: value,
      });
    }
  };

  // ================= UPDATE =================
  const handleUpdate = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", product.name);
    formData.append("description", product.description);
    formData.append("price", product.price);
    formData.append("discount", product.discount);
    formData.append("category", product.category);
    formData.append("stock", product.stock);
    formData.append("mark", product.mark);

    if (product.images) {
      product.images.forEach((img) => {
        formData.append("images", img);
      });
    }

    const res = await fetch(
      `http://localhost:8000/api/products/${product._id}`,
      {
        method: "PUT",
        body: formData,
      }
    );

    if (res.ok) {
      setEditing(false);
    }
  };

  // ================= DELETE =================
  const handleDelete = async () => {
    const res = await fetch(
      `http://localhost:8000/api/products/${product._id}`,
      {
        method: "DELETE",
      }
    );

    if (res.ok) {
      setProduct(null);
    }
  };

  // ================= BACK =================
  const backToSearch = () => {
    setProduct(null);
    setEditing(false);
    setPreviews([]);
  };

  // ================= UI =================
  return (
    <div className="flex flex-col items-center py-8 w-full">

      {/* ================= SEARCH BAR ================= */}
      {!product && (
        <div className="w-full sm:w-[450px]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or description..."
            className="w-full rounded-md border bg-gray-100 py-2 px-4 shadow-sm focus:outline-none"
          />
        </div>
      )}

      {/* ================= LIST ================= */}
      {!product && (
        <div className="w-full max-w-3xl mt-6 space-y-3">
          {products.length === 0 ? (
            <p className="text-gray-400 text-center mt-6">
              No products found
            </p>
          ) : (
            products.map((item) => (
              <div
                key={item._id}
                onClick={() => openProduct(item)}
                className="flex gap-4 bg-white p-3 rounded shadow cursor-pointer hover:scale-[1.01] transition"
              >
                <Image
                  src={item.image}
                  width={60}
                  height={60}
                  alt={item.name}
                  className="rounded object-cover"
                />

                <div>
                  <p className="font-bold">{item.name}</p>
                  <p className="text-sm text-gray-500 line-clamp-1">
                    {item.description}
                  </p>
                  <p className="text-blue-500 font-semibold">
                    {item.price} TND
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ================= PRODUCT VIEW ================= */}
      {product && (
        <div className="w-full mt-10 px-6">

          {/* TOP ACTIONS */}
          <div className="flex justify-between mb-6">
            <button
              onClick={backToSearch}
              className="text-gray-500 underline"
            >
              ← Back
            </button>

            <div className="flex gap-4">
              <button
                onClick={() => setEditing(!editing)}
                className="text-blue-500"
              >
                Edit
              </button>

              <button
                onClick={handleDelete}
                className="text-red-500"
              >
                Delete
              </button>
            </div>
          </div>

          {/* ================= EDIT MODE ================= */}
          {editing ? (
            <div className="grid gap-4 max-w-2xl">

              <input
                name="name"
                value={product.name}
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <input
                name="mark"
                value={product.mark}
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <input
                name="price"
                type="number"
                value={product.price}
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <textarea
                name="description"
                value={product.description}
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <input
                type="file"
                name="images"
                multiple
                onChange={handleChange}
              />

              <div className="grid grid-cols-3 gap-2">
                {previews.map((img, i) => (
                  <Image
                    key={i}
                    src={img}
                    width={100}
                    height={100}
                    alt="preview"
                    className="rounded"
                  />
                ))}
              </div>

              <button
                onClick={handleUpdate}
                className="bg-blue-600 text-white py-2 rounded"
              >
                Save Changes
              </button>
            </div>
          ) : (
            /* ================= VIEW MODE ================= */
            <div>
              <h1 className="text-2xl font-bold">{product.name}</h1>
              <p className="text-gray-600 mt-2">
                {product.description}
              </p>
              <p className="text-xl font-bold mt-2">
                {product.price} TND
              </p>

              <div className="mt-4">
                <Image
                  src={product.image}
                  width={300}
                  height={300}
                  alt={product.name}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}