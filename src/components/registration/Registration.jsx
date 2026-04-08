import { 
    signInWithEmailAndPassword, 
    signInWithPopup, 
    GoogleAuthProvider, 
    createUserWithEmailAndPassword,
    getAuth
 } from "firebase/auth";

 import { useState } from "react";
 import { app } from "../../firebase"

 export default function Registration(){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const auth = getAuth();
    const googleProvider = new GoogleAuthProvider();

    const HandleSignUp = async()=>{
        try {
            await createUserWithEmailAndPassword(auth, email, password)
            console.log("SignUp complete")
        } catch (error) {
            console.log(error)
        }
    }

    const HandleLogin = async(e)=>{
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password)
            console.log("logged in")
        } catch (error) {
            console.log(error)
        }
    }

    const HandleGoogleLogin = async()=>{
        try {
            await signInWithPopup(auth, googleProvider);
            console.log("done")
        } catch (error) {
            console.log(error)
        }
    }

    return(
        <div>
            <form onSubmit={HandleLogin}>
                <input 
                type="email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                placeholder="Insira seu email"
                />

                 <input 
                type="password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                placeholder="Insira sua senha"
                />

                <button type="submit">Log-in</button>
            </form>
            <button onClick={HandleSignUp}>Sign Up</button>
            <button onClick={HandleGoogleLogin}>Continuar com o google</button>
        </div>
    )
 }