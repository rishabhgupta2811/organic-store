import { createContext, useEffect, useState } from "react";

export const WishlistContext = createContext();

function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const toggleWishlist = (product) => {
  console.log("Wishlist clicked:", product);

  const exist = wishlistItems.find(
    (item) => item.id === product.id
  );

  if (exist) {
    console.log("Removing product");

    setWishlistItems(
      wishlistItems.filter((item) => item.id !== product.id)
    );
  } else {
    console.log("Adding product");

    setWishlistItems([...wishlistItems, product]);
  }
};

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        toggleWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export default WishlistProvider;