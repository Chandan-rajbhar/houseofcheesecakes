export function addItemToCart(cart, product, variant, quantity = 1) {
  const safeQty = Math.max(1, Math.floor(quantity));
  const existingIdx = cart.findIndex(
    (item) => item.productId === product.id && item.variantId === variant.id
  );

  if (existingIdx > -1) {
    return cart.map((item, idx) =>
      idx === existingIdx ? { ...item, quantity: item.quantity + safeQty } : item
    );
  }

  return [
    ...cart,
    {
      id: `${product.id}__${variant.id}`,
      productId: product.id,
      handle: product.handle,
      variantId: variant.id,
      title: product.title,
      variantLabel: variant.title,
      price: Number(variant.price),
      image: product.primaryImage || null,
      quantity: safeQty,
    },
  ];
}

export function updateCartItemQuantity(cart, itemId, delta) {
  return cart
    .map((item) =>
      item.id === itemId ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(cart, itemId) {
  return cart.filter((item) => item.id !== itemId);
}

export function calculateCartTotals(cart) {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Number(
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
  );

  return {
    itemCount,
    subtotal,
  };
}
