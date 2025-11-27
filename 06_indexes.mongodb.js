use('ecommerce');
// db.sales.find();
// db.sales.getIndexes();
// Creating indexes fasten the read operations significiently but slower the write operation 
// db.sales.createIndex({ quantity: 1 });
db.sales.getIndexes();