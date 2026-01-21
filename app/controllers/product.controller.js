const product = require("../models/product.model.js");

exports.findAll = (req, res) => {
    product.getAll ((req, res) => {
        if (err)
            res.status(500).send({
                message:err.message || "Error fetch products"
            });
            else res.send(data);
    });

};
exports.create = (req, res) => {
    // Validate request
    if (!req.body.pro_name || !req.body.price || !req.body.cat_id) {
        res.status(400).send({ message: "Content can not be empty!" });
        return;
    }
    // Create a Product object
    const newProduct = new product({
        pro_name: req.body.pro_name,
        price: req.body.price,
        cat_id: req.body.cat_id
    });
    // Save Product in the database
    product.create(newProduct, (error, data) => {
        if (error) {
            res.status(500).send({message: error.message || "Some error occurred while creating the Product."});
        } else {
            res.status(201).send(data);
        }
    });
};

exports.update = (req, res) => {
    // Validate Request
    if (!req.body) {
        res.status(400).send({ message: "data to update cannot be empty!" });
        return;
    }
    // Update the Product in the database
    product.updateById(req.params.id, req.body, (error, data) => {
        if (error) {
            if (error.kind === "not_found") {
                res.status(404).send({ message: `Product with id ${req.params.id}not found.` });
            } else {
                res.status(500).send({ message: `Error updating Product with id ${req.params.id}` });
            }
        } else {
            res.send(data);
        }
    });       
};

exports.delete = (req, res) => {
    // Delete the Product from the database
    product.remove(req.params.id, (error, data) => {
        if (error) {
            if (error.kind === "not_found") {
                res.status(404).send({ message: `Product with id ${req.params.id} not found.` });
            } else {
                res.status(500).send({ message: `Could not delete Product with id ${req.params.id}` });
            }
        } else {
            res.send({ message: "Product was deleted successfully!" });
        }
    });
};

exports.findAll = (req, res) => {
    product.getAll ((err, data) => {
        if (err)
            res.status(500).send({
                message:err.message || "Error fetch products"
            });
        else res.send(data);
    });
};