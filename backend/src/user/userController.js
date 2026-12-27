var userService = require("./userService");

var getDataControllerfn = async (req, res) => {
    var empDetails = await userService.getDataFromDBService();
    res.send({ status: true, data: empDetails });
};

var createUserControllerfn = async (req, res) => {
    var status = await userService.createUserDBService(req.body);
    if (status) {
        res.status(201).send({
            status: true,
            message: "User created successfully",
        });
    } else {
        res.status(400).send({
            status: false,
            message: "Error creating user",
        });
    }
};

var updateUserDataControllerfn = async (req, res) => {
    var status = await userService.updateUserDBService(req.params.id, req.body);
    if (status) {
        res.status(200).send({
            status: true,
            message: "User updated  successfully",
        });
    } else {
        res.status(404).send({ status: false, message: "User not found" });
    }
};

var deleteUserDataControllerfn = async (req, res) => {
    var status = await userService.deleteUserDBService(req.params.id);
    if (status) {
        res.status(200).send({
            status: true,
            message: "User deleted  successfully",
        });
    } else {
        res.status(404).send({ status: false, message: "Error deleting user" });
    }
};
module.exports = {
    getDataControllerfn,
    createUserControllerfn,
    updateUserDataControllerfn,
    deleteUserDataControllerfn,
};
