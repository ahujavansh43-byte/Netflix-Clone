
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify"

const firebaseConfig = {

  apiKey: "AIzaSyCdYT7bPfdaqQhID1iJ5kaneKD6A_p1B7c",

  authDomain: "netflix-clone-49cbd.firebaseapp.com",

  projectId: "netflix-clone-49cbd",

  storageBucket: "netflix-clone-49cbd.firebasestorage.app",

  messagingSenderId: "540391134773",

  appId: "1:540391134773:web:f57e2d80b077e1c59b037c"

};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password)=>{
    try{
    const res = await createUserWithEmailAndPassword(auth,email,password);
    const user = res.user;
    await addDoc(collection(db, "user"),{
        uid: user.uid,
        name,
        authProvider: "local",
        email,
    });
    }catch(error){
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
    }

}

const login = async()=>{
    try{
      signInWithEmailAndPassword(auth, email, password);
    }catch(error){
       console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const logout =()=>{
    signOut(auth);
}

export {auth, db, login, signup, logout};