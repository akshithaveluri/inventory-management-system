const supabase = require("../config/supabase");

const Product = {

    getAllProducts: async () => {
        return await supabase
            .from("products")
            .select("*");
    },

    getProductById: async (id) => {
        return await supabase
            .from("products")
            .select("*")
            .eq("id", id)
            .single();
    },

    addProduct: async (data) => {
        return await supabase
            .from("products")
            .insert([
                {
                    product_name: data.product_name,
                    category: data.category,
                    price: data.price,
                    quantity: data.quantity
                }
            ]);
    },

    updateProduct: async (id, data) => {
        return await supabase
            .from("products")
            .update({
                product_name: data.product_name,
                category: data.category,
                price: data.price,
                quantity: data.quantity
            })
            .eq("id", id);
    },

    deleteProduct: async (id) => {
        return await supabase
            .from("products")
            .delete()
            .eq("id", id);
    }
};

module.exports = Product;