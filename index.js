let express = require("express");
require("dotenv").config();
let app = express();
let cors = require("cors");
let mongoose = require("mongoose");
const enqueryroute = require("./App/router/e-data-router-");
app.use(express.json())
app.use(cors({
    origin: "*"
}));

app.use("/api/enquery", enqueryroute)



mongoose.connect(process.env.DBURL)
    .then(() => {
        console.log("MongoDB connected successfully 🚀");
        app.listen(process.env.PORT || 3000, () => {
            console.log("Your server start is running now.", 'On Port', process.env.PORT)
        })
    })
    .catch((err) => {
        console.log({ status: 0, Message: "Server Error !", Error: err })
    });
