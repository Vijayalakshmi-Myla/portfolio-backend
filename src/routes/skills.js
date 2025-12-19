import { Router } from "express";
import { supabase } from "../supabase.js";
import { auth } from "../auth.js";

const router = Router();

router.get("/", async (_, res) => {
  const { data } = await supabase.from("skills").select("*");
  res.json(data);
});

router.post("/", auth, async (req, res) => {
  const { name, level } = req.body;
  const { data } = await supabase.from("skills").insert({ name, level });
  res.json(data);
});

export default router;
