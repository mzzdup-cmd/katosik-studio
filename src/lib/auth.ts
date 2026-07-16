import {
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from "firebase/auth";
import { getAuthClient } from "@/lib/firebase";

export async function signInWithEmail(
  email: string,
  password: string
): Promise<User> {
  const credential = await signInWithEmailAndPassword(
    getAuthClient(),
    email,
    password
  );
  return credential.user;
}

export async function signOut(): Promise<void> {
  await firebaseSignOut(getAuthClient());
}
