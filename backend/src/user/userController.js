var userService = require("./userService");

// GET /user/getAll — Fetch all employees
var getDataControllerfn = async (req, res) => {
    try {
        var empDetails = await userService.getDataFromDBService();
        res.send({ status: true, data: empDetails });
    } catch (err) {
        res.status(500).send({ status: false, message: err.message });
    }
};

// POST /user/create — Create new employee (handles duplicate email E11000 -> 409)
var createUserControllerfn = async (req, res) => {
    try {
        var status = await userService.createUserDBService(req.body);
        if (status) {
            res.status(201).send({
                status: true,
                message: "Employee created successfully",
            });
        } else {
            res.status(400).send({
                status: false,
                message: "Error creating employee",
            });
        }
    } catch (err) {
        if (
            err.code === 11000 ||
            err.cause?.code === 11000 ||
            err.message?.includes("E11000")
        ) {
            return res.status(409).send({
                status: false,
                message: "This email is already registered.",
            });
        }
        res.status(500).send({
            status: false,
            message: "Something went wrong. Please try again.",
        });
    }
};

// PUT /user/update/:id — Update existing employee (handles duplicate email E11000 -> 409)
var updateUserDataControllerfn = async (req, res) => {
    try {
        var status = await userService.updateUserDBService(
            req.params.id,
            req.body,
        );
        if (status) {
            res.status(200).send({
                status: true,
                message: "Employee updated successfully",
            });
        } else {
            res.status(404).send({
                status: false,
                message: "Employee not found",
            });
        }
    } catch (err) {
        if (
            err.code === 11000 ||
            err.cause?.code === 11000 ||
            err.message?.includes("E11000")
        ) {
            return res.status(409).send({
                status: false,
                message: "This email is already registered.",
            });
        }
        res.status(500).send({
            status: false,
            message: "Something went wrong. Please try again.",
        });
    }
};

// DELETE /user/delete/:id — Delete employee by MongoDB _id
var deleteUserDataControllerfn = async (req, res) => {
    try {
        var status = await userService.deleteUserDBService(req.params.id);
        if (status) {
            res.status(200).send({
                status: true,
                message: "Employee deleted successfully",
            });
        } else {
            res.status(404).send({
                status: false,
                message: "Employee not found",
            });
        }
    } catch (err) {
        res.status(500).send({ status: false, message: err.message });
    }
};

module.exports = {
    getDataControllerfn,
    createUserControllerfn,
    updateUserDataControllerfn,
    deleteUserDataControllerfn,
};
