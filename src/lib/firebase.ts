import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  doc,
  updateDoc,
  arrayUnion,
  type Firestore,
} from 'firebase/firestore';
import type { Lang } from './i18n';

const firebaseConfig = {
  apiKey: import.meta.env.PUBLIC_FIREBASE_API_KEY,
  authDomain: import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.PUBLIC_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.PUBLIC_FIREBASE_APP_ID,
  measurementId: import.meta.env.PUBLIC_FIREBASE_MEASUREMENT_ID,
};

let appInstance: FirebaseApp | null = null;
let dbInstance: Firestore | null = null;

export function getDb(): Firestore | null {
  if (typeof window === 'undefined') return null;
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) return null;
  try {
    if (!appInstance) {
      appInstance = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    }
    if (!dbInstance) {
      dbInstance = getFirestore(appInstance);
    }
    return dbInstance;
  } catch {
    return null;
  }
}

export interface RemoteScore {
  piloto: string;
  lang: Lang;
  aciertos: number;
  total: number;
  quiz: string;
  ts: number;
  expiresAt?: Date;
}

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

export async function saveScoreToCloud(score: RemoteScore): Promise<boolean> {
  const db = getDb();
  if (!db) return false;
  try {
    await addDoc(collection(db, 'quiz_scores'), {
      ...score,
      expiresAt: new Date(Date.now() + THIRTY_DAYS_MS),
    });
    return true;
  } catch {
    return false;
  }
}

export async function loadScoresFromCloud(): Promise<RemoteScore[] | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const q = query(collection(db, 'quiz_scores'), orderBy('ts', 'desc'), limit(200));
    const snap = await getDocs(q);
    const cutoff = Date.now() - THIRTY_DAYS_MS;
    return snap.docs
      .map((d) => d.data() as RemoteScore)
      .filter((s) => !s.ts || s.ts >= cutoff);
  } catch {
    return null;
  }
}

export interface RemoteReply {
  autor: string;
  texto: string;
  ts: number;
}

export interface RemotePost {
  id: string;
  lang: Lang;
  tema: string;
  autor: string;
  titulo: string;
  cuerpo: string;
  ts: number;
  replies: RemoteReply[];
}

export async function loadPostsFromCloud(): Promise<RemotePost[] | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const q = query(collection(db, 'community_posts'), orderBy('ts', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<RemotePost, 'id'>),
    }));
  } catch {
    return null;
  }
}

export async function createPostInCloud(
  post: Omit<RemotePost, 'id' | 'replies'>,
): Promise<string | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const ref = await addDoc(collection(db, 'community_posts'), {
      ...post,
      expiresAt: new Date(Date.now() + THIRTY_DAYS_MS),
      replies: [],
    });
    return ref.id;
  } catch {
    return null;
  }
}

export async function addReplyInCloud(postId: string, reply: RemoteReply): Promise<boolean> {
  const db = getDb();
  if (!db) return false;
  try {
    await updateDoc(doc(db, 'community_posts', postId), {
      replies: arrayUnion(reply),
    });
    return true;
  } catch {
    return false;
  }
}
