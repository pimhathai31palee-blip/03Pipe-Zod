export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS R50 DSLR Camera', type: 'camera', status: 'available', pricePerDay: 450, year: 2566 },
  { id: 2, name: 'Sony Alpha A7 IV Mirrorless', type: 'camera', status: 'borrowed', pricePerDay: 800, year: 2567 },
  { id: 3, name: 'Lenovo ThinkPad T14 Gen 4', type: 'laptop', status: 'available', pricePerDay: 350, year: 2566 },
  { id: 4, name: 'ASUS ROG Zephyrus G14', type: 'laptop', status: 'repair', pricePerDay: 600, year: 2565 },
  { id: 5, name: 'DHT22 Temperature & Humidity Sensor Kit', type: 'sensor', status: 'available', pricePerDay: 80, year: 2564 },
  { id: 6, name: 'LiDAR 2D Laser Scanner Sensor', type: 'sensor', status: 'borrowed', pricePerDay: 500, year: 2567 },
  { id: 7, name: 'Epson EB-X51 XGA Projector', type: 'projector', status: 'available', pricePerDay: 300, year: 2563 },
  { id: 8, name: 'BenQ MH560 Full HD Projector', type: 'projector', status: 'available', pricePerDay: 350, year: 2565 },
  { id: 9, name: 'Raspberry Pi Camera Module 3', type: 'camera', status: 'available', pricePerDay: 120, year: 2566 },
  { id: 10, name: 'Dell Latitude 5440', type: 'laptop', status: 'borrowed', pricePerDay: 400, year: 2567 },
];