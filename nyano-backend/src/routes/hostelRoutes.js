import { Router } from "express";
import { getHostels, getHostelById, createHostel, updateHostel, deleteHostel } from "../controllers/hostelControllers.js";
import { authorize } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getHostels);
router.get("/:id", getHostelById);

router.post("/", authorize("admin"), createHostel);
router.put("/:id", authorize("admin"), updateHostel);

router.delete("/:id", authorize("admin"), deleteHostel);


export default router;
