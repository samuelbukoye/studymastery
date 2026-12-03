import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { getFirebaseDb, isFirebaseConfigured } from './firebase';
import { ClassArm, LoggedInSession } from '@/data/studentsRoster';
import { YearGroup } from '@/types/tia';

export interface CloudQuizAttempt {
  id?: string;
  studentId: string;
  studentName: string;
  admissionNo?: string;
  yearGroup: YearGroup;
  arm?: ClassArm;
  noteId: string;
  noteTopic: string;
  sectionKey: string;
  sectionLabel: string;
  score: number;
  total: number;
  percentage: number;
  submittedAtMs: number;
}

export interface NoteOverrideRecord {
  topic?: string;
  takeawayContent?: string;
}

const ATTEMPTS_COLLECTION = 'quizAttempts';
const OVERRIDES_COLLECTION = 'noteOverrides';

export { isFirebaseConfigured };

export async function saveQuizAttemptToCloud(
  session: LoggedInSession,
  payload: {
    admissionNo?: string;
    noteId: string;
    noteTopic: string;
    sectionKey: string;
    sectionLabel: string;
    score: number;
    total: number;
  }
): Promise<boolean> {
  const db = getFirebaseDb();
  if (!db) return false;
  try {
    const pct = payload.total > 0 ? Math.round((payload.score / payload.total) * 100) : 0;
    await addDoc(collection(db, ATTEMPTS_COLLECTION), {
      studentId: session.id,
      studentName: session.fullName,
      admissionNo: payload.admissionNo ?? '',
      yearGroup: session.yearGroup,
      arm: session.arm ?? 'Admin',
      noteId: payload.noteId,
      noteTopic: payload.noteTopic,
      sectionKey: payload.sectionKey,
      sectionLabel: payload.sectionLabel,
      score: payload.score,
      total: payload.total,
      percentage: pct,
      submittedAtMs: Date.now(),
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (err) {
    console.error('Failed to save quiz attempt to Firestore:', err);
    return false;
  }
}

export function subscribeAllQuizAttempts(
  onData: (attempts: CloudQuizAttempt[]) => void,
  onError?: (err: Error) => void
): () => void {
  const db = getFirebaseDb();
  if (!db) {
    onData([]);
    return () => {};
  }
  const q = query(
    collection(db, ATTEMPTS_COLLECTION),
    orderBy('submittedAtMs', 'desc'),
    limit(1500)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items: CloudQuizAttempt[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          studentId: String(data.studentId ?? ''),
          studentName: String(data.studentName ?? 'Unknown'),
          admissionNo: data.admissionNo ? String(data.admissionNo) : undefined,
          yearGroup: Number(data.yearGroup ?? 4) as YearGroup,
          arm: data.arm as ClassArm | undefined,
          noteId: String(data.noteId ?? ''),
          noteTopic: String(data.noteTopic ?? ''),
          sectionKey: String(data.sectionKey ?? 'main'),
          sectionLabel: String(data.sectionLabel ?? 'Topic Quiz'),
          score: Number(data.score ?? 0),
          total: Number(data.total ?? 0),
          percentage: Number(data.percentage ?? 0),
          submittedAtMs: Number(data.submittedAtMs ?? Date.now()),
        };
      });
      onData(items);
    },
    (err) => {
      console.error('Firestore subscription error:', err);
      if (onError) onError(err);
    }
  );
}

export async function fetchStudentQuizAttempts(
  studentId: string
): Promise<CloudQuizAttempt[]> {
  const db = getFirebaseDb();
  if (!db || !studentId) return [];
  try {
    const q = query(
      collection(db, ATTEMPTS_COLLECTION),
      where('studentId', '==', studentId),
      limit(300)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          studentId: String(data.studentId ?? ''),
          studentName: String(data.studentName ?? ''),
          admissionNo: data.admissionNo ? String(data.admissionNo) : undefined,
          yearGroup: Number(data.yearGroup ?? 4) as YearGroup,
          arm: data.arm as ClassArm | undefined,
          noteId: String(data.noteId ?? ''),
          noteTopic: String(data.noteTopic ?? ''),
          sectionKey: String(data.sectionKey ?? 'main'),
          sectionLabel: String(data.sectionLabel ?? 'Topic Quiz'),
          score: Number(data.score ?? 0),
          total: Number(data.total ?? 0),
          percentage: Number(data.percentage ?? 0),
          submittedAtMs: Number(data.submittedAtMs ?? 0),
        };
      })
      .sort((a, b) => a.submittedAtMs - b.submittedAtMs);
  } catch (err) {
    console.error('Failed to fetch student attempts:', err);
    return [];
  }
}

export async function saveNoteOverrideToCloud(
  noteId: string,
  override: NoteOverrideRecord
): Promise<boolean> {
  const db = getFirebaseDb();
  if (!db) return false;
  try {
    await setDoc(doc(db, OVERRIDES_COLLECTION, noteId), {
      ...override,
      updatedAtMs: Date.now(),
    });
    return true;
  } catch (err) {
    console.error('Failed to save note override:', err);
    return false;
  }
}

export async function deleteNoteOverrideFromCloud(noteId: string): Promise<boolean> {
  const db = getFirebaseDb();
  if (!db) return false;
  try {
    await deleteDoc(doc(db, OVERRIDES_COLLECTION, noteId));
    return true;
  } catch (err) {
    console.error('Failed to delete note override:', err);
    return false;
  }
}

export async function fetchAllNoteOverridesFromCloud(): Promise<Record<string, NoteOverrideRecord>> {
  const db = getFirebaseDb();
  if (!db) return {};
  try {
    const snap = await getDocs(collection(db, OVERRIDES_COLLECTION));
    const out: Record<string, NoteOverrideRecord> = {};
    snap.forEach((d) => {
      const data = d.data();
      out[d.id] = {
        topic: data.topic !== undefined ? String(data.topic) : undefined,
        takeawayContent: data.takeawayContent !== undefined ? String(data.takeawayContent) : undefined,
      };
    });
    return out;
  } catch (err) {
    console.error('Failed to fetch note overrides:', err);
    return {};
  }
}
