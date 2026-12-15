import * as Hostel from "../models/hostelModel.js";
import { AppError } from "../utils/AppError.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid hostel id", 400);
  }
  return id;
}

function validateHostel(body = {}) {
  const { name, area, price } = body;
  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 120) {
    return "Hostel name must be between 2 and 120 characters";
  }
  if (typeof area !== "string" || area.trim().length < 2 || area.trim().length > 100) {
    return "Area must be between 2 and 100 characters";
  }
  if (price === "" || price === null || !Number.isFinite(Number(price)) || Number(price) <= 0) {
    return "Monthly price must be a positive number";
  }
  return null;
}

export async function getHostels(req, res) {
  res.json(await Hostel.findAll(req.query.area?.trim()));
}

export async function getHostelById(req, res) {
  const hostel = await Hostel.findById(parseId(req.params.id));
  if (!hostel) throw new AppError("Hostel not found", 404);
  res.json(hostel);
}

export async function createHostel(req, res) {
  const error = validateHostel(req.body);
  if (error) throw new AppError(error, 400);
  const { name, area, price } = req.body;
  res.status(201).json(await Hostel.create(name.trim(), area.trim(), Number(price)));
}

export async function updateHostel(req, res) {
  const id = parseId(req.params.id);
  const error = validateHostel(req.body);
  if (error) throw new AppError(error, 400);
  const { name, area, price } = req.body;
  const hostel = await Hostel.update(id, name.trim(), area.trim(), Number(price));
  if (!hostel) throw new AppError("Hostel not found", 404);
  res.json(hostel);
}

export async function deleteHostel(req, res) {
  const hostel = await Hostel.remove(parseId(req.params.id));
  if (!hostel) throw new AppError("Hostel not found", 404);
  res.json({ message: "Hostel deleted", hostel });
}
