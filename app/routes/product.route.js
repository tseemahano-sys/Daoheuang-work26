module.exports = app => {
    const auth = require('./authen.route');

    app.get("/products",auth, products.findAll);
    app.post("/products",auth, products.create);
    app.put("/products/:id",auth, products.update);
    app.delete("/products/:id",auth, products.delete);
}
