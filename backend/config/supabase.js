const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_PUBLISHABLE_KEY
);
console.log(process.env.SUPABASE_PUBLISHABLE_KEY);
console.log(process.env.SUPABASE_URL);

module.exports = supabase;