var userModel = require("./userModel");

module.exports.getDataFromDBService = () => {
    return userModel.find({});
};

module.exports.createUserDBService = async (userDetails) => {
    const userModelData = new userModel({
        name: userDetails.name,
        email: userDetails.email,
        phone: userDetails.phone,
    });

    await userModelData.save();
    return true;
};

module.exports.updateUserDBService = (id, userDetails) => {
    return userModel.findByIdAndUpdate(id, userDetails, { new: true });
};

module.exports.deleteUserDBService = (id) => {
    return userModel.findByIdAndDelete(id);
};
