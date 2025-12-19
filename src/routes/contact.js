import { Router } from "express";
import { supabase } from "../supabase.js";
import { auth } from "../auth.js";

const router = Router();

/**
 * GET contact details (PUBLIC)
 */
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("contact_details")
    .select("*")
    .single(); 

  if (error) return res.status(500).json(error);
  res.json(data);
});

/** PUT update contact details (PROTECTED)
 */

router.put("/", auth, async (req, res) => {
  try {
    console.log("Request body:", req.body);
    const { email, phone, address, whatsapp, linkedin, github } = req.body;

    const { data: existing, error: fetchError } = await supabase
      .from("contact_details")
      .select("id")
      .maybeSingle();

    console.log("Existing row:", existing, "Fetch error:", fetchError);

    if (!existing) {
      const { data: insertData, error: insertError } = await supabase
        .from("contact_details")
        .insert({
          email,
          phone,
          address,
          whatsapp,
          linkedin,
          github,
          updated_at: new Date(),
        })
        .select()
        .single();

      console.log("Insert error:", insertError);
      if (insertError) return res.status(500).json(insertError);
      return res.json(insertData);
    }

    const { data, error } = await supabase
      .from("contact_details")
      .update({
        email,
        phone,
        address,
        whatsapp,
        linkedin,
        github,
        created_at: new Date(),
        updated_at: new Date(),
      })
      .eq("id", existing.id)
      .select()
      .single();

    console.log("Update error:", error);
    if (error) return res.status(500).json(error);
    res.json(data);
  } catch (err) {
    console.error("PUT /contact exception:", err);
    res.status(500).json({ error: err.message });
  }
});


export default router;
