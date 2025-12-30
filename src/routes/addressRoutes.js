const genericRoute = require("./genericRoute");
const addressController = require("../controllers/addressController");
module.exports = genericRoute(addressController);
