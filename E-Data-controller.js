const enqueryModle = require("../molde/E-data-modle-");

let enqueryInsert = async (req, res) => {
  try {
    let {
      name,
      phone,
      whatsno,
      country,
      city,
      address,
      products,      // 🛒 NEW
      totalAmount    // 💰 NEW
    } = req.body;

    let enquiry = new enqueryModle({
      name,
      phone,
      whatsno,
      country,
      city,
      address,

      products: products || [],       // fallback empty array
      totalAmount: totalAmount || 0
    });

    await enquiry.save();

    res.send({
      status: 1,
      message: "Information + Order Saved Successfully!",
      Data: enquiry
    });

  } catch (err) {
    res.send({
      status: 0,
      message: "Error while saving data",
      error: err
    });
  }
};

module.exports = { enqueryInsert };