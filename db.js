require('dotenv').config();
const mongoose = require('mongoose');

const mongoUri = process.env.MONGO_URI;

// Connect to MongoDB
mongoose.connect(mongoUri)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

const recordSchema = new mongoose.Schema({
  name: { type: String, required: true },
  value: { type: String, required: true },
  created: { type: Date, default: Date.now }
});

const Record = mongoose.model('Record', recordSchema);

// Async CRUD operations
module.exports = {
  addRecord: async (data) => {
    const record = new Record(data);
    return await record.save();
  },

  listRecords: async () => {
    return await Record.find().sort({ created: 1 });
  },

  updateRecord: async (id, name, value) => {
    const result = await Record.findByIdAndUpdate(id, { name, value }, { new: true });
    return result;
  },

  deleteRecord: async (id) => {
    const result = await Record.findByIdAndDelete(id);
    return result;
  }
};

