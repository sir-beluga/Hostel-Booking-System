export const hostels = [
  { id: 1, name: "Green Valley Hostel", area: "Baneshwor", price: 6000 },
  { id: 2, name: "Sunrise Hostel", area: "Koteshwor", price: 4500 },
  { id: 3, name: "Himalayan Boys Hostel", area: "Kalanki", price: 5000 },
  { id: 4, name: "City Girls Hostel", area: "Baneshwor", price: 7000 },
];
let nxtId = 5;

export function generateId(){
    return nxtId++;
}
