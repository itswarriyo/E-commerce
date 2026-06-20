let express = require("express");
const { enqueryInsert } = require("../Controller/E-Data-controller");


let enqueryroute = express.Router();

enqueryroute.post("/insert", enqueryInsert);

module.exports = enqueryroute;


