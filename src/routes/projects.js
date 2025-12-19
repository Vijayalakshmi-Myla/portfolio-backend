import { Router } from "express";
import { supabase } from "../supabase.js";
import { auth } from "../auth.js";

const router = Router();

/**
 * GET all projects (public)
 */
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return res.status(500).json(error);
  res.json(data);
});

/**
 * CREATE project (admin)
 */
router.post("/", auth, async (req, res) => {
  const { title, description, image, link } = req.body;

  const { data, error } = await supabase.from("projects").insert({
    title,
    description,
    image,
    link
  });

  if (error) return res.status(500).json(error);
  res.json(data);
});

/**
 * UPDATE project (admin)
 */
router.put("/:id", auth, async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from("projects")
    .update(req.body)
    .eq("id", id);

  if (error) return res.status(500).json(error);
  res.json(data);
});

/**
 * DELETE project (admin)
 */
router.delete("/:id", auth, async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", id);

  if (error) return res.status(500).json(error);
  res.json({ success: true });
});

export default router;
