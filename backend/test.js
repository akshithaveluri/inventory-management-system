const supabase = require("./config/supabase");

app.get("/test-supabase", async (req, res) => {
    const { data, error } = await supabase
        .from("products")
        .select("*");

    if (error) {
        return res.status(500).json(error);
    }

    res.json(data);
});