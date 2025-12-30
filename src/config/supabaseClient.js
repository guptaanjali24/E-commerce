import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || "https://hkphnykfrignyniqehfu.supabase.co";
const supabaseKey =
  process.env.SUPABASE_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhrcGhueWtmcmlnbnluaXFlaGZ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk3NDc3MjQsImV4cCI6MjA3NTMyMzcyNH0.Dfd-A_q7wVrLU4kVHc0hX40i1wJUEh-x1Zl4I0LH5q8";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
