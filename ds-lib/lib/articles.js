import { collection, addDoc, deleteDoc, updateDoc, doc, query, where, onSnapshot, Timestamp, } from "firebase/firestore";
import { getFirebaseDb } from "./firebase";
const COLLECTION = "articles";
export function subscribeToArticles(userId, tab, callback) {
    const q = query(collection(getFirebaseDb(), COLLECTION), where("userId", "==", userId));
    return onSnapshot(q, (snap) => {
        let articles = snap.docs.map((d) => (Object.assign({ id: d.id }, d.data())));
        // Client-side filtering to avoid composite index requirements
        if (tab === "unread") {
            articles = articles.filter((a) => !a.isRead && !a.isArchived);
        }
        else if (tab === "favorites") {
            articles = articles.filter((a) => a.isFavorite);
        }
        else if (tab === "archive") {
            articles = articles.filter((a) => a.isArchived);
        }
        else {
            articles = articles.filter((a) => !a.isArchived);
        }
        // Sort by savedAt descending
        articles.sort((a, b) => {
            var _a, _b, _c, _d, _e, _f;
            const aTime = (_c = (_b = (_a = a.savedAt) === null || _a === void 0 ? void 0 : _a.toMillis) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : 0;
            const bTime = (_f = (_e = (_d = b.savedAt) === null || _d === void 0 ? void 0 : _d.toMillis) === null || _e === void 0 ? void 0 : _e.call(_d)) !== null && _f !== void 0 ? _f : 0;
            return bTime - aTime;
        });
        callback(articles);
    });
}
export async function saveArticle(data) {
    return addDoc(collection(getFirebaseDb(), COLLECTION), Object.assign(Object.assign({}, data), { savedAt: Timestamp.now(), readAt: null, isRead: false, isArchived: false, isFavorite: false, tags: [] }));
}
export async function toggleFavorite(id, current) {
    return updateDoc(doc(getFirebaseDb(), COLLECTION, id), { isFavorite: !current });
}
export async function toggleArchive(id, current) {
    return updateDoc(doc(getFirebaseDb(), COLLECTION, id), { isArchived: !current });
}
export async function markAsRead(id) {
    return updateDoc(doc(getFirebaseDb(), COLLECTION, id), {
        isRead: true,
        readAt: Timestamp.now(),
    });
}
export async function deleteArticle(id) {
    return deleteDoc(doc(getFirebaseDb(), COLLECTION, id));
}
export async function updateTags(id, tags) {
    return updateDoc(doc(getFirebaseDb(), COLLECTION, id), { tags });
}
