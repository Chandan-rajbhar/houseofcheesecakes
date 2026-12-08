import { describe, expect, it } from 'vitest';
import {
  addItemToCart,
  calculateCartTotals,
  removeCartItem,
  updateCartItemQuantity,
} from '../src/domain/cartLogic.js';

const mockProduct = {
  id: 8913062134019,
  handle: 'banana-pudding-cheesecake',
  title: 'Banana Pudding Cheesecake',
  primaryImage: '/assets/images/Banana_Pudding_Cheesecake-_Personal_Size.png',
};

const personalVariant = { id: 46414394228995, title: 'Personal Cheesecake', price: '9.01' };
const largeVariant = { id: 46414394294531, title: '9" Large Cheesecake', price: '44.00' };

describe('cartLogic', () => {
  it('adds items and increments existing matching product+variant lines', () => {
    let cart = addItemToCart([], mockProduct, personalVariant, 1);
    expect(cart).toHaveLength(1);
    expect(cart[0].quantity).toBe(1);

    cart = addItemToCart(cart, mockProduct, personalVariant, 2);
    expect(cart).toHaveLength(1);
    expect(cart[0].quantity).toBe(3);

    cart = addItemToCart(cart, mockProduct, largeVariant, 1);
    expect(cart).toHaveLength(2);
  });

  it('updates item quantity and removes line when quantity drops to zero', () => {
    let cart = addItemToCart([], mockProduct, personalVariant, 2);
    const id = cart[0].id;

    cart = updateCartItemQuantity(cart, id, -1);
    expect(cart[0].quantity).toBe(1);

    cart = updateCartItemQuantity(cart, id, -1);
    expect(cart).toHaveLength(0);
  });

  it('removes item by id', () => {
    const cart = addItemToCart([], mockProduct, personalVariant, 1);
    expect(removeCartItem(cart, cart[0].id)).toHaveLength(0);
  });

  it('calculates itemCount and subtotal accurately', () => {
    let cart = addItemToCart([], mockProduct, personalVariant, 2);
    cart = addItemToCart(cart, mockProduct, largeVariant, 1);
    const totals = calculateCartTotals(cart);
    expect(totals.itemCount).toBe(3);
    expect(totals.subtotal).toBe(62.02);
  });
});
