const { db } = require("../config/firebase");

const COLLECTION = "ideas";

const saveIdea = (userId, params, idea) =>
  db.collection(COLLECTION).add({
    userId,
    ...params,
    idea,
    createdAt: new Date().toISOString(),
  });

const getIdeasByUser = async (userId) => {
  const snap = await db
    .collection(COLLECTION)
    .where("userId", "==", userId)
    .orderBy("createdAt", "desc")
    .limit(20)
    .get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

const deleteIdeaById = async (ideaId, userId) => {
  const doc = await db.collection(COLLECTION).doc(ideaId).get();
  if (!doc.exists || doc.data().userId !== userId) {
    const err = new Error("Idea not found");
    err.status = 404;
    throw err;
  }
  await db.collection(COLLECTION).doc(ideaId).delete();
};

module.exports = { saveIdea, getIdeasByUser, deleteIdeaById };
