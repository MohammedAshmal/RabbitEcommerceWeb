import React from "react";

const CartContents = () => {
  const cartProducts = [
    {
      productId: 1,
      name: "T-Shirt",
      price: 29.99,
      size: "M",
      color: "Red",
      quantity: 2,
      image: "https://picsum.photos/200?random=1",
    },
    {
      productId: 2,
      name: "Jeans",
      price: 59.99,
      size: "XL",
      color: "Blue",
      quantity: 1,
      image: "https://picsum.photos/200?random=2",
    },
    {
      productId: 3,
      name: "Sneakers",
      price: 89.99,
      size: "L",
      color: "White",
      quantity: 1,
      image: "https://picsum.photos/200?random=3",
    },
  ];
  return (
    <div>
      {cartProducts.map((item, index) => {
        return (
          <div
            key={index}
            className="flex items-start justify-between py-4 border-b border-gray-200"
          >
            <div className="flex items-start">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-24 object-cover rounded mr-4"
              />
              <div className="grow">
                <h3 className="text-sm font-medium">{item.name}</h3>
                <p className="text-xs text-gray-500">
                  Size: {item.size}, Color: {item.color}
                </p>
                <div className="flex items-center mt-2">
                  <button className="border rounded px-2 py text-xl font-medium">
                    -
                  </button>
                    <span className="mx-4">{item.quantity}</span>
                  <button className="border rounded px-2 py text-xl font-medium">
                    +
                  </button>
                </div>
                <div>
                    <p className="text-sm font-medium mt-2">${(item.price * item.quantity).toFixed(2)}</p>
                    <button></button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CartContents;
