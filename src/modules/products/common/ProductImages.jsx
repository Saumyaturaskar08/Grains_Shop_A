function ProductImages() {
  const images = [
    "https://5.imimg.com/data5/ANDROID/Default/2022/6/VP/RJ/QU/24176663/product-jpeg-500x500.jpg",

    "https://m.media-amazon.com/images/I/71M7hM0JvKL.jpg",

    "https://m.media-amazon.com/images/I/61xw2u0wY9L.jpg",

    "https://tiimg.tistatic.com/fp/1/007/564/natural-and-organic-cumin-seeds-1kg-packaging-weight-dried-jeera-for-cooking-694.jpg",
  ];

  return (
    <div
      className="
        bg-white
        border
        border-stone-200
        rounded-3xl
        p-6
      "
    >

      {/* HEADER */}
      <div className="mb-6">

        <h2 className="text-2xl font-bold text-stone-800">
          Product Images
        </h2>

        <p className="text-stone-500 mt-2">
          Product gallery preview
        </p>

      </div>

      {/* MAIN IMAGE */}
      <div
        className="
          overflow-hidden
          rounded-3xl
          border
          border-stone-200
        "
      >

        <img
          src={images[0]}
          alt="product"
          className="
            w-full
            h-[320px]
            object-cover
          "
        />

      </div>

      {/* THUMBNAILS */}
      <div
        className="
          grid
          grid-cols-2
          md:grid-cols-4
          gap-4
          mt-5
        "
      >

        {images.map((image, index) => (

          <div
            key={index}
            className="
              overflow-hidden
              rounded-2xl
              border
              border-stone-200
              cursor-pointer
              hover:border-green-700
              transition
            "
          >

            <img
              src={image}
              alt="product"
              className="
                w-full
                h-28
                object-cover
              "
            />

          </div>
        ))}

      </div>

    </div>
  );
}

export default ProductImages;