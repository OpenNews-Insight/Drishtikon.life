const mongoose = require('mongoose');

const mongoUri = "mongodb://admin:X7p9Q2r5T8z3V6b1N4m7K0j3L5s8D2f6@vmi2564804.contaboserver.net:31700/admin?authSource=admin&directConnection=true";

async function checkDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
      directConnection: true,
    });
    
    console.log('Connected successfully!');
    
    // List all databases
    const admin = mongoose.connection.db.admin();
    const dbs = await admin.listDatabases();
    console.log('\nAvailable databases:');
    dbs.databases.forEach(db => {
      console.log(`- ${db.name} (${(db.sizeOnDisk / 1024 / 1024).toFixed(2)} MB)`);
    });
    
    // Switch to google_news_database
    const db = mongoose.connection.useDb('google_news_database');
    const collections = await db.db.listCollections().toArray();
    
    console.log('\nCollections in google_news_database:');
    for (const collection of collections) {
      const count = await db.collection(collection.name).countDocuments();
      console.log(`- ${collection.name}: ${count} documents`);
    }
    
    // Check google_news_events collection specifically
    if (collections.find(c => c.name === 'google_news_events')) {
      console.log('\nSample document from google_news_events:');
      const sample = await db.collection('google_news_events').findOne();
      if (sample) {
        console.log('Sample document structure:');
        console.log('- _id:', sample._id);
        console.log('- title:', sample.title ? sample.title.substring(0, 100) + '...' : 'N/A');
        console.log('- category:', sample.category);
        console.log('- last_updated:', sample.last_updated);
        console.log('- has info:', !!sample.info);
        if (sample.info) {
          console.log('- sources count:', sample.info.sources ? sample.info.sources.length : 0);
          console.log('- has bias_summary:', !!sample.info.bias_summary);
          console.log('- has source_summary:', !!sample.info.source_summary);
        }
      } else {
        console.log('No documents found in google_news_events');
      }
      
      // Get a few more samples with different categories
      console.log('\nSample documents by category:');
      const categories = ['বাংলাদেশ', 'বিশ্ব', 'ব্যবসায়', 'খেলাধূলা', 'বিনোদন'];
      for (const category of categories) {
        const count = await db.collection('google_news_events').countDocuments({ category });
        console.log(`- ${category}: ${count} documents`);
      }
    }
    
  } catch (error) {
    console.error('Database connection error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
}

checkDatabase();