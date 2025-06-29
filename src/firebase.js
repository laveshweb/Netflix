
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { collection, getFirestore, addDoc } from "firebase/firestore";
import { toast } from "react-toastify";



const firebaseConfig = {
  apiKey: "AIzaSyCQ1Hefv3P1ZgmW-wRxYf6sxfb9jfZQrK8",
  authDomain: "laveshnet.firebaseapp.com",
  projectId: "laveshnet",
  storageBucket: "laveshnet.firebasestorage.app",
  messagingSenderId: "759521653922",
  appId: "1:759521653922:web:6bf6bb9d7a0fa24b3013fb",
  measurementId: "G-QVH0MGG2M2"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

const signUp = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    })
  } catch (error) {
    console.log(error)
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }

}

const logIn = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password)
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
}


const logout = () => {
  signOut(auth)
}

export { auth, db, logIn, signUp, logout }