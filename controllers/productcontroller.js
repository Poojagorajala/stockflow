const { getPool } = require('../db.js');

const createproductForm = async (req, res) => {
if (!req.session.user) {
        return res.redirect('/users/login');
}
    res.render('createproduct');
};

const createproduct=async(req,res) => {
const { product_name, category, region, status, quantity } = req.body;
const vendor_id = req.session.user?.user_id;
    if (!vendor_id) {
        return res.redirect('/users/login');
    }
    try {
        const pool = getPool();
        const upload_image = req.file ? '/image/' + req.file.filename : null;
        await pool.query(`
       INSERT INTO products (product_name, category, region, status, quantity, vendor_id, upload_image)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
       [product_name, category, region, status, quantity, vendor_id, upload_image]);
       res.redirect('/products/all');
    } catch (error) {
        console.error('Error inserting product:', error.message);
        res.status(500).send('Internal server error');
    }
}

const getAllproducts = async (req, res) => {
    try {
        const pool = getPool();
        const query = `select * from products`;
        const result = await pool.query(query);
        const product = result.rows;
        const user = req.session.user;
        res.render('allproducts', { product, user});
    } catch (error) {
        console.error('error in getting the products', error.message);
        throw error;
    }
};

const editproductform = async (req, res) => {
    const productId = req.params.id;
    try {
        const pool = getPool();
        const query = `select * from products where product_id=$1`;
        const result = await pool.query(query, [productId]);

        if (!productId) {
            res.status(404).send('error in editing the form');
        }
       res.render('editProduct', { product: result.rows[0] });

    } catch (error) {
        console.error('error in editing the product form', error.message);
        throw error;
    }
};

const updateProduct = async (req, res) => {
const productId = req.params.id;
const { product_name, category, region, status, quantity,upload_image} = req.body;
const new_upload_image = req.file ? '/image/' + req.file.filename : upload_image;
try {
    const pool = getPool();
    await pool.query(
    `UPDATE products SET product_name = $1,
        category = $2, 
        region = $3, 
        status = $4, 
        quantity = $5,
        upload_image=$6 
        WHERE product_id = $7`,
        [product_name, category, region, status, quantity,new_upload_image,productId]
        );
        res.redirect('/products/all');
    } catch (err) {
        console.error('Error updating product:', err.message);
        res.status(500).send('Internal server error');
    }
};
 
const deleteProduct = async (req, res) => {
    const productId = req.params.id;
    try {
        const pool = getPool();
        const query = `DELETE FROM products WHERE product_id = $1`;

        const result = await pool.query(query, [productId]);
        console.log(result.rows);
        return res.redirect('/products/all');
    } catch (error) {
        console.error('error in deleting the product', error.message);
        throw error
    }
}
module.exports = { createproductForm, createproduct, getAllproducts, updateProduct, editproductform, deleteProduct };

