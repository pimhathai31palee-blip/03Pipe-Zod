export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ครัวป้าแดง', category: 'rice', price: 55, spicyLevel: 3 },
  { id: 2, name: 'ข้าวผัดต้มยำกุ้ง', shop: 'ครัวป้าแดง', category: 'rice', price: 70, spicyLevel: 4 },
  { id: 3, name: 'ก๋วยเตี๋ยวเรือน้ำตกหมู', shop: 'ก๋วยเตี๋ยวเรือลุงสม', category: 'noodle', price: 45, spicyLevel: 2 },
  { id: 4, name: 'บะหมี่เกี๊ยวหมูแดง', shop: 'ก๋วยเตี๋ยวเรือลุงสม', category: 'noodle', price: 50, spicyLevel: 1 },
  { id: 5, name: 'ชาไทยเย็น', shop: 'คาเฟ่ต้นไม้', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 6, name: 'อเมริกาโน่เย็น', shop: 'คาเฟ่ต้นไม้', category: 'drink', price: 45, spicyLevel: 0 },
  { id: 7, name: 'บัวลอยไข่หวาน', shop: 'ขนมหวานแม่นวล', category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 8, name: 'ข้าวเหนียวมะม่วง', shop: 'ขนมหวานแม่นวล', category: 'dessert', price: 65, spicyLevel: 0 },
  { id: 9, name: 'ข้าวหมูกรอบคั่วพริกเกลือ', shop: 'ครัวป้าแดง', category: 'rice', price: 60, spicyLevel: 3 },
  { id: 10, name: 'ก๋วยเตี๋ยวต้มยำทะเล', shop: 'ก๋วยเตี๋ยวเรือลุงสม', category: 'noodle', price: 60, spicyLevel: 4 },
];