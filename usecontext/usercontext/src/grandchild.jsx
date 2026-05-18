import React,{useContext} from 'react';
import UserContext from "./usercontext.jsx";


function Grandchild(){
    const user = useContext(UserContext)
    return(
        <div style={{padding: '10px',border: '2px solid yellow'}}>
            <h3>grandchild </h3>
            <p>username <strong>{user}</strong></p>
        
        </div>
    )
}
export default Grandchild







// usecontext ka child parent grandchild usercontext wala example smjjaooo

// Chalo useContext ko Parent → Child → Grandchild example se step-by-step samajhte hain 🔥
// Ye React ka important concept hai — aur tum React seekh rahi ho so ye must hai.

// 🎯 Problem (Without useContext)
// Agar Parent → Child → Grandchild data bhejna ho to normally:

// Parent → props → Child → props → Grandchild
// Ye prop drilling kehlata hai 😵‍💫
// Isko solve karta hai useContext

// 🎯 useContext Structure
// 3 Steps hote hain:

// Context create karo

// Parent me Provider lagao

// Child / Grandchild me useContext se data lo

// Step 1 — usercontext.jsx
// import { createContext } from "react";

// const UserContext = createContext();

// export default UserContext;
// Yaha hum Context create kar rahe hain

// Step 2 — App.jsx (Parent Component)
// import { useState } from 'react'
// import UserContext from './usercontext.jsx'
// import Parent from './parent.jsx'

// function App() {

//   const [user, setUser] = useState("Priyanka")

//   return (
//     <>
//       <UserContext.Provider value={user}>
//         <h2>App Component</h2>
//         <Parent/>
//       </UserContext.Provider>
//     </>
//   )
// }

// export default App
// Yaha kya hua 🤔
// UserContext.Provider
// Ye data supply karta hai

// value={user}
// Ye data hai jo sab child components ko milega

// Step 3 — Parent.jsx
// import Child from "./child";

// function Parent() {
//   return (
//     <>
//       <h2>Parent Component</h2>
//       <Child/>
//     </>
//   )
// }

// export default Parent;
// Parent me data receive nahi kiya
// Still Child ko mil jayega 😎

// Yehi power hai useContext ki

// Step 4 — Child.jsx
// import Grandchild from "./grandchild";

// function Child() {
//   return (
//     <>
//       <h3>Child Component</h3>
//       <Grandchild/>
//     </>
//   )
// }

// export default Child;
// Child bhi directly use nahi kar raha
// Still Grandchild ko milega

// Step 5 — Grandchild.jsx
// import { useContext } from "react";
// import UserContext from "./usercontext";

// function Grandchild(){

// const user = useContext(UserContext)

// return(
// <>
// <h4>Grandchild Component</h4>
// <h1>User : {user}</h1>
// </>
// )

// }

// export default Grandchild;
// Final Output
// App Component
// Parent Component
// Child Component
// Grandchild Component
// User : Priyanka
// Visual Flow
// App
//  │
// Parent
//  │
// Child
//  │
// Grandchild  ← useContext yaha use hua
// Simple Language Me
// Thing	Meaning
// createContext	data box create
// Provider	data dena
// useContext	data lena
// Real Life Example
// Socho:

// 👩‍🏫 Teacher (App)
// 📚 Monitor (Parent)
// 👦 Student (Child)
// 👶 New Student (Grandchild)

// Teacher ne bola:

// "Sabko bolo test hai"

// Teacher → directly sabko message mil gaya
// Beech me pass karne ki zarurat nahi

// Yehi useContext hai

// Kab use karte hain
// Jab data common ho:

// user name

// login info

// theme

// language

// cart items

// Agar chaho mai diagram bana ke bhi samjha du
// ya multiple values wala example bhi bana du (user + age) 🚀



// Step 1 — usercontext.jsx ======================== JavaScript

// yha usercontext ka kya mtblb hota iski jgh hum koi b naam ki file bna skte hai kya

// Haan bilkul ✅ usercontext naam ka koi special meaning nahi hota
// Tum koi bhi naam rakh sakti ho 😄

// usercontext.jsx sirf file ka naam hai — React ka koi rule nahi hai ki ye hi naam hona chahiye.

// Example — Same Code Different Names
// Tum ye naam bhi rakh sakti ho:

// UserData.jsx

// Context.jsx

// GlobalContext.jsx

// MyContext.jsx

// AuthContext.jsx

// Sab same kaam karenge 🔥

// Example 1 — MyContext.jsx
// import { createContext } from "react";

// const MyContext = createContext();

// export default MyContext;
// App.jsx
// import MyContext from "./MyContext"
// Bas naam same hona chahiye import karte waqt

// Important Rule ⚠️
// File naam kuch bhi ho sakta hai
// But import karte waqt same naam use karna padega

// Wrong ❌

// import UserContext from "./MyContext"
// Correct ✅

// import MyContext from "./MyContext"
// usercontext naam kyu use karte hain normally?
// Developers readable banane ke liye naam rakhte hain:

// Name	Use
// UserContext	user data
// AuthContext	login data
// ThemeContext	dark / light mode
// CartContext	shopping cart
// Best Practice
// File naming:

// UserContext.jsx
// Context variable:

// const UserContext = createContext();
// Same naam rakhna best hota hai
// Taaki confusion na ho 😄

// Ek aur important baat 👇

// File name Capital letter se start karo

// ✅ UserContext.jsx
// ❌ usercontext.jsx

// React me ye best practice hai

// Agar chaho mai multiple data wala example bhi bana du:

// user + age + city
// Wo real project jaisa hota hai 🚀



