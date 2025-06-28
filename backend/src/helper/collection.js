const mongoose = require("mongoose");
const { getModelForCollection } = require("../db");

/**
 * Get all dynamic models for every collection in the current database.
 */
const getAllDynamicModels = async () => {
  const db = mongoose.connection.db;
  const collections = await db.listCollections().toArray();

  return collections.map((coll) => getModelForCollection(coll.name));
};

/**
 * Iterates over all dynamic models (collections) and returns the first document that matches the condition.
 * @param {Object} condition - The Mongo query condition.
 * @returns {Object|null} - The first matching document (leaned) or null if none is found.
 */
const findDocumentAcrossCollections = async (condition) => {
  const models = await getAllDynamicModels();
  for (const model of models) {
    const doc = await model.findOne(condition).lean();
    if (doc) return doc;
  }
  return null;
};

/**
 * Iterates over all dynamic models (collections) and aggregates documents that match the condition.
 * Optionally sorts the results.
 * @param {Object} condition - The Mongo query condition.
 * @param {Object} sortCondition - The sort object (default: {}).
 * @returns {Array} - An array of matching documents (leaned) from all collections.
 */
const queryDocumentsAcrossCollections = async (
  condition,
  sortCondition = {}
) => {
  const models = await getAllDynamicModels();
  let results = [];
  for (const model of models) {
    const docs = await model.find(condition).sort(sortCondition).lean();
    results = results.concat(docs);
  }
  return results;
};

module.exports = {
  getAllDynamicModels,
  findDocumentAcrossCollections,
  queryDocumentsAcrossCollections,
};
