use('ecommerce');
// db.products.find()
// db.products.find({"name":"Wireless Mouse"});
// db.products.find({"category":"Electronics"});
// db.products.find({ price: { $gt: 1000 } })
// db.products.find({ price: { $gte: 1000, $lte: 50000 } })

// ---------------Symbols and their meanings-----------
// $gt: Greater Than
// $gte: Greater Than or Equal To
// $lt: Less Than
// $lte: Less Than or Equal To
// $ne: Not Equal To


// db.products.find({ $or: [{ category: "Electronics" }, { stock: { $lt: 50 } }] })

// db.products.find({}, { name: 1, price: 1, _id: 0 })

// db.products.find().sort({ price: -1 }).limit(2) // used in pagination

db.products.find().skip(1).limit(1) // used in pagination