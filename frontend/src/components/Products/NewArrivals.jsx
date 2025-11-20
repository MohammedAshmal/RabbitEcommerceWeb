import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const NewArrivals = () => {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);

  const newArrivals = [
    {
      _id: 1,
      name: "Stylish Shirt",
      price: "$50",
      images: [
        {
          url: "https://picsum.photos/500/500?random=1",
          alt: "Stylish Shirt",
        },
      ],
    },
    {
      _id: 2,
      name: "Casual Jeans",
      price: "$70",
      images: [
        {
          url: "https://picsum.photos/500/500?random=2",
          alt: "Casual Jeans",
        },
      ],
    },
    {
      _id: 3,
      name: "Elegant Dress",
      price: "$90",
      images: [
        {
          url: "https://picsum.photos/500/500?random=3",
          alt: "Elegant Dress",
        },
      ],
    },
    {
      _id: 4,
      name: "Running Shoes",
      price: "$120",
      images: [
        {
          url: "https://picsum.photos/500/500?random=4",
          alt: "Running Shoes",
        },
      ],
    },
    {
      _id: 5,
      name: "Leather Jacket",
      price: "$150",
      images: [
        {
          url: "https://picsum.photos/500/500?random=5",
          alt: "Leather Jacket",
        },
      ],
    },
  ];

  const scroll = (direction) => {
    const scrollAmount = direction === "left" ? -300 : 300;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  //Update Scroll Buttons

  const updateScrollButtons = () => {
    const container = scrollRef.current;
    if (container) {
      const leftScroll = container.scrollLeft;
      const rightScrollable =
        container.scrollWidth - container.scrollWidth >
        leftScroll + container.clientWidth;
      setCanScrollLeft(leftScroll > 0);
      setCanScrollRight(rightScrollable);
    }

    console.log({
      scrollLeft: container.scrollLeft,
      clientWidth: container.clientWidth,
      containerScrollWidth: container.scrollWidth,
    });
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      container.addEventListener("scroll", updateScrollButtons);
    }
  });

  return (
    <section>
      <div className="container mx-auto text-center mb-16 relative">
        <h2 className="text-3xl font-bold mb-4">Explore New Arrivals</h2>
        <p className="text-lg text-gray-600 mb-8">
          Discover the latest styles straight off the runway, freshly added to
          keep your wardrobe on the cutting edge of fashion.
        </p>

        {/* Scroll Button */}
        <div className="absolute right-0 bottom-[-50px] flex space-x-2">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className="p-2 rounded border bg-white text-black"
          >
            <FiChevronLeft className="text-2xl" />
          </button>
          <button className="p-2 rounded border bg-white text-black">
            <FiChevronRight className=" text-2xl" />
          </button>
        </div>
      </div>

      {/* Scrobble content */}
      <div
        ref={scrollRef}
        className="container mx-auto overflow-x-scroll flex space-x-6 relative"
      >
        {newArrivals.map((product) => (
          <div
            key={product._id}
            className="min-w-full sm:min-w-[50%] lg:min-w-[30%] relative "
          >
            <img src={product.images[0].url} alt={product.images[0].alt} />
            <div className="absolute bottom-0 left-0 right-0 backdrop-blur-md text-white opacity-80 p-4 rounded-b-lg">
              <Link to={`/product/${product._id}`} className="block">
                <h4 className="font-medium">{product.name}</h4>
                <p className="mt-1">${product.price}</p>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
