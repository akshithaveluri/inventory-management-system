const supabase = require("../config/supabase");

exports.getProducts = async (req, res) => {

    const { data, error } = await supabase
        .from("products")
        .select("*");

    if (error) {
        return res.status(500).json(error);
    }

    res.json(data);
};

exports.addProduct = async (req, res) => {

    const { data, error } = await supabase
        .from("products")
        .insert([req.body]);

    if (error) {
        return res.status(500).json(error);
    }

    res.json({
        message: "Product Added Successfully",
        data
    });
};

exports.updateProduct = async (req, res) => {

    const { error } = await supabase
        .from("products")
        .update(req.body)
        .eq("id", req.params.id);

    if (error) {
        return res.status(500).json(error);
    }

    res.json({
        message: "Product Updated"
    });
};

exports.deleteProduct = async (req, res) => {

    const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", req.params.id);

    if (error) {
        return res.status(500).json(error);
    }

    res.json({
        message: "Product Deleted"
    });
};

exports.stockIn = async (req, res) => {

    const { product_id, quantity } = req.body;

    const { data: product, error: fetchError } =
        await supabase
            .from("products")
            .select("quantity")
            .eq("id", product_id)
            .single();

    if (fetchError) {
        return res.status(500).json(fetchError);
    }

    const { error } = await supabase
        .from("products")
        .update({
            quantity: product.quantity + quantity
        })
        .eq("id", product_id);

    if (error) {
        return res.status(500).json(error);
    }

    await supabase
        .from("inventory_history")
        .insert([
            {
                product_id,
                action_type: "IN",
                quantity_changed: quantity
            }
        ]);

    res.json({
        message: "Stock Added"
    });
};

exports.stockOut = async (req, res) => {

    const { product_id, quantity } = req.body;

    const { data: product, error: fetchError } =
        await supabase
            .from("products")
            .select("quantity")
            .eq("id", product_id)
            .single();

    if (fetchError) {
        return res.status(500).json(fetchError);
    }

    const { error } = await supabase
        .from("products")
        .update({
            quantity: product.quantity - quantity
        })
        .eq("id", product_id);

    if (error) {
        return res.status(500).json(error);
    }

    await supabase
        .from("inventory_history")
        .insert([
            {
                product_id,
                action_type: "OUT",
                quantity_changed: quantity
            }
        ]);

    res.json({
        message: "Stock Removed"
    });
};

exports.getHistory = async (req, res) => {

    const { data, error } = await supabase
        .from("inventory_history")
        .select(`
            history_id,
            action_type,
            quantity_changed,
            action_date,
            products (
                product_name
            )
        `)
        .order("action_date", {
            ascending: false
        });

    if (error) {
        return res.status(500).json(error);
    }

    res.json(data);
};