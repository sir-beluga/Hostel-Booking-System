import { hostels, generateId } from "../data/hostelData.js";

// GET /api/hostels            -> all hostels
// GET /api/hostels?area=...   -> only hostels in that area
export function getHostels(req,res){
    const {area} = req.query;

    if(area){
        const filtered = hostels.filter(
            (h) => h.area.toLowerCase() === area.toLowerCase()
        );
        return res.json(filtered);
    }
    res.json(hostels);
};

export function getHostelById(req,res){
    const id = Number(req.params.id);
    const hostel = hostels.find(
        (h)=> h.id === id
    );
    if(!hostel){
        return res.status(404).json({message:"Not found"});
    };
    res.json(hostel);
};

export function createHostel(req, res) {
  const { name, area, price } = req.body;
  if (!name || !area || typeof price !== "number") {
    return res.status(400).json({ message: "Name, area and price are required" });
  }
  const newHostel = { id: generateId(), name, area, price };
  hostels.push(newHostel);
  res.status(201).json(newHostel);
}

export function updateHostel(req,res) {
  const id = Number(req.params.id);
  const { name, area, price } = req.body;

  const hostel = hostels.find((h) => h.id === id);

  if (!hostel) {
    return res.status(404).json({ message: "Not found" });
  }

  if (!name || !area || typeof price !== "number") {
    return res.status(400).json({ message: "invalid entries" });
  }

  hostel.name = name;
  hostel.area = area;
  hostel.price = price;

  res.json(hostel);
}

export function deleteHostel(req,res) {
  const id = Number(req.params.id);
  const index = hostels.findIndex((h) => h.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Hostel not found" });
  }
  const removed = hostels.splice(index, 1)[0];
  res.json({ message: "Hostel deleted", hostel: removed });
}
