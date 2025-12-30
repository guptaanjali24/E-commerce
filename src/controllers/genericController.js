const supabase = require("../config/supabaseClient");

// Ye function ek controller factory return karega
function genericController(tableName) {
  return {
    // ✅ Get all rows
    async getAll(req, res) {
      const { data, error } = await supabase.from(tableName).select("*");
      if (error) return res.status(400).json({ error: error.message });
      res.status(200).json(data);
    },

    // ✅ Get single record by id
    async getById(req, res) {
      const { id } = req.params;
      const { data, error } = await supabase
        .from(tableName)
        .select("*")
        .eq("id", id)
        .single();

      if (error) return res.status(400).json({ error: error.message });
      res.status(200).json(data);
    },

    // ✅ Create new record
    async create(req, res) {
      const { data, error } = await supabase.from(tableName).insert(req.body);
      if (error) return res.status(400).json({ error: error.message });
      res.status(201).json(data);
    },

    // ✅ Update existing record
    async update(req, res) {
      const { id } = req.params;
      const { data, error } = await supabase
        .from(tableName)
        .update(req.body)
        .eq("id", id)
        .select();
      if (error) return res.status(400).json({ error: error.message });
      res.status(200).json(data);
    },

    // ✅ Delete record
    async remove(req, res) {
      const { id } = req.params;
      const { error } = await supabase.from(tableName).delete().eq("id", id);
      if (error) return res.status(400).json({ error: error.message });
      res.status(204).send();
    },
  };
}

module.exports = genericController;
