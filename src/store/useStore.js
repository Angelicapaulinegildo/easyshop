import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const starter = {
  users: [
    {id:"u1",name:"System Administrator",email:"admin@easyshop.com",password:"admin123",role:"admin"},
    {id:"u2",name:"Demo Seller",email:"seller@easyshop.com",password:"seller123",role:"seller"},
    {id:"u3",name:"Demo Customer",email:"customer@easyshop.com",password:"customer123",role:"customer"}
  ],
  products: [
    {id:"p1",name:"Classic Tote Bag",category:"Accessories",price:499,stock:18,image:"https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500&q=80",description:"A simple everyday tote bag.",sellerId:"u2"},
    {id:"p2",name:"Minimal Ceramic Mug",category:"Home",price:249,stock:32,image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80",description:"A clean ceramic mug for daily use.",sellerId:"u2"},
    {id:"p3",name:"Everyday Sneakers",category:"Fashion",price:1299,stock:12,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",description:"Comfortable sneakers for everyday wear.",sellerId:"u2"},
    {id:"p4",name:"Desk Plant",category:"Home",price:189,stock:25,image:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&q=80",description:"A little green touch for your workspace.",sellerId:"u2"},
    {id:"p5",name:"Wireless Earbuds",category:"Electronics",price:899,stock:9,image:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",description:"Compact wireless audio for everyday use.",sellerId:"u2"},
    {id:"p6",name:"Notebook Set",category:"Stationery",price:159,stock:40,image:"https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500&q=80",description:"Minimal notebooks for notes and ideas.",sellerId:"u2"}
  ],
  orders: []
};

export const useStore = create(
  persist(
    (set, get) => ({
      ...starter,
      currentUser: null,
      cart: [],

      login: (email, password) => {
        const user = get().users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        if(user) { set({ currentUser: user, cart: [] }); return true; }
        return false;
      },
      register: (name, email, password) => {
        if(get().users.some(u => u.email.toLowerCase() === email.toLowerCase())) return false;
        const newUser = { id: "u" + Date.now(), name, email, password, role: "customer" };
        set(state => ({ users: [...state.users, newUser] }));
        return true;
      },
      logout: () => set({ currentUser: null, cart: [] }),
      addToCart: (product) => {
        const { cart } = get();
        const existing = cart.find(item => item.productId === product.id);
        if(existing) {
          if(existing.qty >= product.stock) return false;
          set({ cart: cart.map(item => item.productId === product.id ? { ...item, qty: item.qty + 1 } : item) });
        } else {
          set({ cart: [...cart, { productId: product.id, name: product.name, price: product.price, image: product.image, qty: 1 }] });
        }
        return true;
      },
      changeQty: (id, delta) => {
        const { cart, products } = get();
        const item = cart.find(i => i.productId === id);
        const product = products.find(p => p.id === id);
        if(!item) return;
        if(delta > 0 && item.qty >= product.stock) return;
        const newQty = item.qty + delta;
        if(newQty <= 0) set({ cart: cart.filter(i => i.productId !== id) });
        else set({ cart: cart.map(i => i.productId === id ? { ...i, qty: newQty } : i) });
      },
      removeFromCart: (id) => set(state => ({ cart: state.cart.filter(i => i.productId !== id) })),
      processOrder: () => {
        const { cart, products, orders, currentUser } = get();
        const total = cart.reduce((a, i) => a + (i.qty * i.price), 0);
        const updatedProducts = products.map(p => {
          const cartItem = cart.find(c => c.productId === p.id);
          return cartItem ? { ...p, stock: p.stock - cartItem.qty } : p;
        });
        const newOrder = {
          id: "o" + Date.now(),
          customerId: currentUser.id,
          customerName: currentUser.name,
          items: [...cart],
          total,
          status: "pending",
          date: new Date().toISOString()
        };
        set({ products: updatedProducts, orders: [...orders, newOrder], cart: [] });
      },
      updateOrderStatus: (id, status) => set(state => ({
        orders: state.orders.map(o => o.id === id ? { ...o, status } : o)
      })),
      deleteProduct: (id) => set(state => ({ products: state.products.filter(p => p.id !== id) })),
      saveProduct: (productData, id) => {
        if(id) {
          set(state => ({ products: state.products.map(p => p.id === id ? { ...p, ...productData } : p) }));
        } else {
          const newProduct = { id: "p" + Date.now(), ...productData, sellerId: get().currentUser.id };
          set(state => ({ products: [...state.products, newProduct] }));
        }
      },
      deleteUser: (id) => set(state => ({ users: state.users.filter(u => u.id !== id) })),
    }),
    { name: 'easyshop_v3' } // BINAGO NATIN ITO PARA MA-RESET ANG LOCALSTORAGE
  )
);