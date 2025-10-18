import "./signup.css";
import { useEffect, useState } from "react";
import { db } from "../../../firebaseconfig";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { collection, addDoc } from "firebase/firestore";

function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userData, setUserdata] = useState("");
  const auth = getAuth();

  function submit(e) {
    e.preventDefault();
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        alert("success");
        setUserdata(user);
        storeData();

        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        alert(error);
        // ..
      });

    async function storeData() {
      try {
        const docRef = await addDoc(collection(db, "users"), {
          name: fullName,
          email: email,
          uid: userData.uid,
        });
        console.log("Document written with ID: ", docRef.id);
      } catch (e) {
        console.error("Error adding document: ", e);
      }
    }

    setFullName("");
    setEmail("");
    setPassword("");
  }
  useEffect(() => {
    console.log(userData);
  }, [userData]);
  return (
    <>
      <div className="signup-form flex flex-col items-center justify-center">
        <h2>SIGNUP FORM</h2>
        <form action="" className="flex flex-col items-start" onSubmit={submit}>
          <label htmlFor="fullname">Full Name</label>
          <input
            type="text"
            placeholder="Enter Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label htmlFor="password">Password</label>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <a href="#" className="text-end">
            forgot password
          </a>
          <button type="submit" className="submit">
            Submit
          </button>
        </form>
        <p>
          Already registered! <a href="#">Login Here</a>
        </p>
      </div>
    </>
  );
}

export default Signup;
