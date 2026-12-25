import { Article, ArticleInput, FilterTab } from "./types";
export declare function subscribeToArticles(userId: string, tab: FilterTab, callback: (articles: Article[]) => void): import("@firebase/firestore").Unsubscribe;
export declare function saveArticle(data: Omit<ArticleInput, "savedAt" | "readAt" | "isRead" | "isArchived" | "isFavorite" | "tags">): Promise<import("@firebase/firestore").DocumentReference<import("@firebase/firestore").DocumentData, import("@firebase/firestore").DocumentData>>;
export declare function toggleFavorite(id: string, current: boolean): Promise<void>;
export declare function toggleArchive(id: string, current: boolean): Promise<void>;
export declare function markAsRead(id: string): Promise<void>;
export declare function deleteArticle(id: string): Promise<void>;
export declare function updateTags(id: string, tags: string[]): Promise<void>;
