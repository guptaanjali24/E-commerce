const { supabase } = require("../config/supabaseClient");

const genericService = (tableName) => {
  return {
    // ✅ Get all records
    async getAll() {
      const { data, error } = await supabase.from(tableName).select("*");
      if (error) throw new Error(error.message);
      return data;
    },

    // ✅ Get record by ID
    async getById(id) {
      const { data, error } = await supabase.from(tableName).select("*").eq("id", id).single();
      if (error) throw new Error(error.message);
      return data;
    },

    // ✅ Create record
    async create(payload) {
      const { data, error } = await supabase.from(tableName).insert([payload]).select();
      if (error) throw new Error(error.message);
      return data[0];
    },

    // ✅ Update record
    async update(id, payload) {
      const { data, error } = await supabase.from(tableName).update(payload).eq("id", id).select();
      if (error) throw new Error(error.message);
      return data[0];
    },

    // ✅ Delete record
    async remove(id) {
      const { error } = await supabase.from(tableName).delete().eq("id", id);
      if (error) throw new Error(error.message);
      return { message: "Record deleted successfully" };
    }
  };
};

module.exports = genericService;
