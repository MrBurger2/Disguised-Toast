import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  emoji: string;
  badge?: string;
  description: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent {
  title = 'EduShop';

  cartCount = signal(0);
  activeCategory = signal('All');
  cartOpen = signal(false);
  cartItems = signal<{ product: Product; qty: number }[]>([]);

  categories = ['All', 'Notebooks', 'Stationery', 'Tech', 'Bags', 'Art'];

  products: Product[] = [
    { id: 1, name: 'Premium Spiral Notebook', category: 'Notebooks', price: 149, originalPrice: 199, emoji: '📓', badge: 'Sale', description: '200 pages, college-ruled, lay-flat binding.' },
    { id: 2, name: 'Pastel Ballpen Set (12)', category: 'Stationery', price: 89, emoji: '🖊️', description: 'Smooth writing, 12 pastel colors included.' },
    { id: 3, name: 'Scientific Calculator', category: 'Tech', price: 699, originalPrice: 850, emoji: '🔢', badge: 'Popular', description: 'Solar-powered, 240+ functions.' },
    { id: 4, name: 'Backpack Pro Student', category: 'Bags', price: 1299, emoji: '🎒', badge: 'New', description: 'Waterproof, USB port, 30L capacity.' },
    { id: 5, name: 'Watercolor Set 24', category: 'Art', price: 399, emoji: '🎨', description: '24 vivid colors, professional grade pigments.' },
    { id: 6, name: 'Sticky Notes Mega Pack', category: 'Stationery', price: 129, emoji: '🗒️', description: '5 sizes, 10 colors, 500 sheets total.' },
    { id: 7, name: 'USB Study Lamp', category: 'Tech', price: 449, originalPrice: 550, emoji: '💡', badge: 'Sale', description: 'Eye-care LED, 3 brightness levels.' },
    { id: 8, name: 'Hardbound Sketchbook', category: 'Notebooks', price: 249, emoji: '📔', description: 'A5 size, 160gsm paper, 80 sheets.' },
    { id: 9, name: 'Marker Set 20pcs', category: 'Art', price: 199, emoji: '✏️', description: 'Dual tip, alcohol-based, vivid colors.' },
    { id: 10, name: 'Pencil Case Organizer', category: 'Bags', price: 219, emoji: '🗃️', badge: 'New', description: 'Large capacity, 3 zipper compartments.' },
    { id: 11, name: 'Correction Tape 3pk', category: 'Stationery', price: 79, emoji: '📏', description: 'Smooth application, refillable design.' },
    { id: 12, name: 'Wireless Earbuds Study', category: 'Tech', price: 999, emoji: '🎧', badge: 'Popular', description: 'Noise isolation, 6hr battery, great for focus.' },
  ];

  get filteredProducts() {
    const cat = this.activeCategory();
    return cat === 'All' ? this.products : this.products.filter(p => p.category === cat);
  }

  get cartTotal() {
    return this.cartItems().reduce((sum, i) => sum + i.product.price * i.qty, 0);
  }

  setCategory(cat: string) {
    this.activeCategory.set(cat);
  }

  addToCart(product: Product) {
    const items = this.cartItems();
    const existing = items.find(i => i.product.id === product.id);
    if (existing) {
      this.cartItems.set(items.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      this.cartItems.set([...items, { product, qty: 1 }]);
    }
    this.cartCount.set(this.cartItems().reduce((s, i) => s + i.qty, 0));
  }

  removeFromCart(id: number) {
    const updated = this.cartItems().filter(i => i.product.id !== id);
    this.cartItems.set(updated);
    this.cartCount.set(updated.reduce((s, i) => s + i.qty, 0));
  }

  toggleCart() {
    this.cartOpen.set(!this.cartOpen());
  }
}
