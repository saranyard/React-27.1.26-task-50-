// Day - 1
// project 1 code (personal bio)

// const { useState } = require("react");

// import PersonalBio from "./components/personal";
// function App()
// {
//   return(
//     <div>
//       <PersonalBio 
//       name="saranya"
//       age={30}
//       bio="Web Developer"/>
//     </div>
//   );
// }
// export default App;



// project 2 code (greeting)

// import Greet from "./components/greeting";
// function App() {
//   return (
//     <div>
//       <h1 style={{textAlign:"center"}}>Welcome to React App</h1>
//       <Greet name=" Saranya" />
//     </div>
//   );
// }
// export default App;


// project 3 code (counter)

// import Counter from "./components/counter";
// function App()
// {
//   return(
//     <div>
//       <Counter/>
//     </div>
//   );
// }
// export default App;



// project 4 code (Hobby list)

// import HobbyList from "./components/hobbies";
// function App() {
//   const userHobbies = [
//     'Reading',
//     'Hiking',
//     'Photography',
//     'Cooking',
//     'Gaming',
//     'Gardening',
//     'Painting',
//     'Yoga'
//   ];

//   return (
//     <div className="app">
//       <h1>My Hobbies</h1>
//       <HobbyList hobbies={userHobbies} />
//     </div>
//   );
// }

// export default App;




// HobbyList program oda App code 
// import HobbyList from "./components/hobbies";

// function App() {
//   const hobbies = ['Reading', 'Gaming', 'Cooking', 'Swimming'];

//   return <HobbyList hobbies={hobbies} />;
// }

// export default App;



// Day - 2 
// Project 1 code 

// import Welcome from "./components/welcomemsg";

// function App() {

//   return(
//     < Welcome msg="Welcome to React Learning!" />
//   );
// }
// export default App;



// Project 2 code 
// import Clickcounter from "./components/clickcounter";
// function App()
// {
//   return(
//     <Clickcounter/>
//   );
// }
// export default App;



// Project 3 code 
// import ShowHide from "./components/showhidetext";
// import Hello from "./components/showhidetext";
// function App()
// {
//   return(
//     // <ShowHide/>
//     <Hello/>
//   );
// }
// export default App;



// Project 4 code 
// import Timer from "./components/timerwithclasscomponent";
// function App()
// {
//   return(
//     <Timer/>
//   );
// }
// export default App;





// Day - 3 
// Project 1
// import StudentList from "./components/6.1.26/listrender(studentlist)";
// import StudentListWithIndex from "./components/6.1.26/listrender(studentlist)";
// function App()
// {
//   return(
//     <div>
//       {/* <StudentList/> */}
//       <StudentListWithIndex/>
//     </div>
//   )
// }
// export default App;

// -------------------------

// Project 2
// import TaskList from "./components/6.1.26/taskmanager";
// function App()
// {
//   return(
//     <div>
//       <TaskList/>
//     </div>
//   )
// }
// export default App;


// ------------------------ 


// Project 3
// import Greeting from "./components/6.1.26/greeting message.";
// function App()
// {
//   return(
//     <div>
//       <Greeting/>
//     </div>
//   )
// }
// export default App;
// ----------------------------------- 

// Project 4
// import Numberfilter from "./components/6.1.26/number filter";
// function App() {
//   return (
//     <div>
//       <Numberfilter />
//     </div>
//   )
// }
// export default App;




// Day - 4
// Project 1
// import LoginForm from "./components/8.1.26/login form";
// function App() {
//   return (
//     <div style={{
//       display: "flex", justifyContent: "center", alignItems: "center",
//       gap: "50px", flexDirection: "column"
//     }}>
//       <h2>Login Form</h2>
//       <LoginForm />
//     </div>
//   )

// }
// export default App;


// Project 2
// import TodoList from "./components/8.1.26/todolist";
// function App() {
//   return (
//     <div>
//       <TodoList />
//     </div>
//   )

// }
// export default App;

// Project 3
// import ContactForm from "./components/8.1.26/contact form";
// function App() {
//   return (
//     <div>
//       <ContactForm />
//     </div>
//   )

// }
// export default App;

// Project 4

// import SubscriptionForm from "./components/8.1.26/subscription form";
// function App() {
//   return (
//     <div>
//       <SubscriptionForm />
//     </div>
//   )

// }
// export default App;








// Day - 5

//Project : 1 Portfolio website 
// import { Routes, Route, Link } from "react-router-dom";
// import Navbar from "./components/9.1.26/Simple Portfolio Website/navbar";
// import Home from "./components/9.1.26/Simple Portfolio Website/home";
// import About from "./components/9.1.26/Simple Portfolio Website/about";
// import Contact from "./components/9.1.26/Simple Portfolio Website/contact";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </>
//   );
// }

// export default App;





//Project : 2 Navigation App
// import { Routes, Route } from "react-router-dom";
// import Home from "./components/9.1.26/Navigation App/Home";
// import Services from "./components/9.1.26/Navigation App/Service";
// import Contact from "./components/9.1.26/Navigation App/Contact";
// import Navbar from "./components/9.1.26/Navigation App/NavBar";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/services" element={<Services />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </>
//   );
// }

// export default App;






// Project : 3 Blog App 
// import { Routes, Route } from "react-router-dom";
// import Blog from "./components/9.1.26/Blog App/blog"; 
// import Post from "./components/9.1.26/Blog App/post";
// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Blog />} />
//       <Route path="/post/:id" element={<Post />} />
//     </Routes>
//   );
// }

// export default App;




// Project : 4 Movie Details App 
// import { Routes, Route } from "react-router-dom";

// import Movies from "./components/9.1.26/MovieDetailsApp/Movies";
// import MovieDetails from "./components/9.1.26/MovieDetailsApp/MovieDetails";

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Movies />} />
//       <Route path="/movie/:id" element={<MovieDetails />} />
//     </Routes>
//   );
// }

// export default App;




// Day - 6
// Project : 1 Theme Switcher 
// import { useContext } from "react";
// import ThemeContext from "./components/14.1.26/Theme Switcher";
// import ThemeButton from "./components/14.1.26/ThemeButton";
// function App()
// {
//   const{theme}=useContext(ThemeContext);
//   return(
//     <div className={theme}>
//       <ThemeButton/>
//     </div>
//   );
// }
// export default App;




// Project : 2 User Authentication 
// import { useContext } from "react";
// import AuthButton from "./components/14.1.26/User Authentication/AuthButton";
// import AuthContext from "./components/14.1.26/User Authentication/UserAuth";
// import AuthProvider  from "./components/14.1.26/User Authentication/UserAuth";
// function App()
// {
//   const{auth}=useContext(AuthContext);
//   return(
//     <div className={auth}>
//       <AuthButton/>
//     </div>
//   );
// }
// export default App;



// Project : 3 Counter Context 
// import CounterButton from "./components/14.1.26/Counter Context/CounterButton";
// function App(){
//   return(
//     <div>
//       <CounterButton/>
//     </div>
//   )
// }
// export default App;





// Project : 4 Language Selector Context 
// import LanguageButton from "./components/14.1.26/Language Selector/LanguageButton";
// function App(){
//   return(
//     <div>
//       <LanguageButton/>
//     </div>
//   )
// }
// export default App;




// Day - 7
// Project : 1 Create a useCounter Hook
// import useCounter from "./components/20.1.26/useCounter Hook/useCounter";
// function App() {
//   const { count, increment, decrement, reset } = useCounter(0);

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>Counter: {count}</h1>
//       <button onClick={increment}>Increment</button>
//       <button onClick={decrement}>Decrement</button>
//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }

// export default App;



// Project : 2 Create a useFetch Hook 
// import useFetch from "./components/20.1.26/useFetch Hook/useFetch";
// export default function App() {
//   const { data, loading, error } = useFetch(
//     "https://jsonplaceholder.typicode.com/users"
//   );

//   if (loading) return <h2>Loading...</h2>;
//   if (error) return <h2>{error}</h2>;

//   return (
//     <div>
//       <h2>Users</h2>
//       {data.map((user) => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//     </div>
//   );
// }



// Project : 3 Create a useHover Hook

// import useHover from "./components/20.1.26/useHover Hook/useHover";

// export default function App() {
//   const { isHover, onMouseEnter, onMouseLeave } = useHover();

//   return (
//     <div
//       onMouseEnter={onMouseEnter}
//       onMouseLeave={onMouseLeave}
//       style={{
//         padding: "30px",
//         width: "200px",
//         border: "2px solid black",
//         background: isHover ? "lightgreen" : "white",
//       }}
//     >
//       {isHover ? "Hovered ✅" : "Not Hovered ❌"}
//     </div>
//   );
// }


// Project : 4 Create a useMediaQuery Hook

// import useMediaQuery from "./components/20.1.26/useMediaQuery Hook/useMediaQuery.js";

// export default function App() {
//   const isMobile = useMediaQuery("(max-width: 600px)");

//   return (
//     <h2>{isMobile ? "Mobile Screen 📱" : "Desktop Screen 💻"}</h2>
//   );
// }






// 23.1.25 Task 1 - 50 
// 1.Create a React app and display a simple welcome message.
// import React from "react";

// function App() {
//   return <h1>Welcome to React App!</h1>;
// }

// export default App;



// 2.Create a functional component and render it inside App.
// import React from "react";

// function Greeting() {
//   return <p>Hello from Functional Component!</p>;
// }

// function App() {
//   return (
//     <div>
//       <h1>App Component</h1>
//       <Greeting />
//     </div>
//   );
// }

// export default App;






// 3.Display your name using JSX.

// import React from "react";

// function App() {
//   const name = "Saranya";
//   return <h2>My name is {name}</h2>;
// }

// export default App;






// 4.Use useState to display a counter value.
// import React, { useState } from "react";

// function App() {
//   const [count, setCount] = useState(5);

//   return <h2>Counter: {count}</h2>;
// }

// export default App;




// 5.Add a button to increment the counter.
// import React, { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h2>Counter: {count}</h2>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//     </div>
//   );
// }

// export default App;




// 6.Add a button to decrement the counter.
// import React, { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h2>Counter: {count}</h2>
//       <button onClick={() => setCount(count - 1)}>Decrement</button>
//     </div>
//   );
// }

// export default App;



// 7.Reset the counter value using a button.
// import React, { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h2>Counter: {count}</h2>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//       <button onClick={() => setCount(count - 1)}>Decrement</button>
//       <button onClick={() => setCount(0)}>Reset</button>
//     </div>
//   );
// }

// export default App;



// 8.Display current date and time in a component.
// import React, { useState } from "react";

// function App() {
//   const [dateTime, setDateTime] = useState(new Date().toLocaleString());

//   return (
//     <div>
//       <h2>Current Date & Time: {dateTime}</h2>
//       <button onClick={() => setDateTime(new Date().toLocaleString())}>
//         Update
//       </button>
//     </div>
//   );
// }

// export default App;





// 9.Change text color on button click using state.
// import React, { useState } from "react";

// function App() {
//   const [color, setColor] = useState("black");

//   return (
//     <div>
//       <p style={{ color }}>This text changes color</p>
//       <button onClick={() => setColor(color === "black" ? "red" : "black")}>
//         Change Color
//       </button>
//     </div>
//   );
// }

// export default App;




// 10.Toggle text visibility using a button.
// import React, { useState } from "react";

// function App() {
//   const [visible, setVisible] = useState(true);

//   return (
//     <div>
//       <button onClick={() => setVisible(!visible)}>Toggle Text</button>
//       {visible && <p>Now you see me!</p>}
//     </div>
//   );
// }

// export default App;




// 11. Create an input field and display entered text below
// import React, { useState } from "react";

// function App() {
//   const [text, setText] = useState("");

//   return (
//     <div>
//       <input
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         placeholder="Type something"
//       />
//       <p>You typed: {text}</p>
//     </div>
//   );
// }

// export default App;




// 12.Convert input text to uppercase on button click.
// import React, { useState } from "react";

// function App() {
//   const [text, setText] = useState("");

//   const toUpper = () => setText(text.toUpperCase());

//   return (
//     <div>
//       <input value={text} onChange={(e) => setText(e.target.value)} />
//       <button onClick={toUpper}>Uppercase</button>
//       <p>{text}</p>
//     </div>
//   );
// }

// export default App;





// 13. Create a simple login form (username & password)
// import React, { useState } from "react";

// function App() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   return (
//     <div>
//       <input
//         placeholder="Username"
//         value={username}
//         onChange={(e) => setUsername(e.target.value)}
//       />
//       <input
//         placeholder="Password"
//         type="password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <p>Username: {username}</p>
//       <p>Password: {password}</p>
//     </div>
//   );
// }

// export default App;





// 14.Display form values on submit.
// import React, { useState } from "react";
// function App() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [submitted, setSubmitted] = useState(null);
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSubmitted({ username, password });
//   };
//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         placeholder="Username"
//         value={username}
//         onChange={(e) => setUsername(e.target.value)}
//       />
//       <input
//         placeholder="Password"
//         type="password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <button type="submit">Submit</button>
//       {submitted && (
//         <p>
//           Username: {submitted.username}, Password: {submitted.password}
//         </p>
//       )}
//     </form>
//   );
// }
// export default App;







// 15.Show a message conditionally based on login status.
// import React, { useState } from "react";

// function App() {
//   const [loggedIn, setLoggedIn] = useState(false);

//   return (
//     <div>
//       <button onClick={() => setLoggedIn(!loggedIn)}>
//         {loggedIn ? "Logout" : "Login"}
//       </button>
//       {loggedIn ? <p>Welcome back!</p> : <p>Please login</p>}
//     </div>
//   );
// }

// export default App;






// 16.Create a list using an array and display it using map().
// import React from "react";

// function App() {
//   const fruits = ["Apple", "Banana", "Orange"];

//   return (
//     <ul>
//       {fruits.map((fruit, index) => (
//         <li key={index}>{fruit}</li>
//       ))}
//     </ul>
//   );
// }

// export default App;





// 17. Display index value along with list items
// import React from "react";

// function App() {
//   const fruits = ["Apple", "Banana", "Orange"];

//   return (
//     <ul>
//       {fruits.map((fruit, index) => (
//         <li key={index}>
//           {index}: {fruit}
//         </li>
//       ))}
//     </ul>
//   );
// }

// export default App;





// 18. Render a component conditionally using if or ternary
// import React, { useState } from "react";

// function App() {
//   const [show, setShow] = useState(true);

//   return (
//     <div>
//       <button onClick={() => setShow(!show)}>Toggle Message</button>
//       {show ? <p>This is visible</p> : <p>This is hidden</p>}
//     </div>
//   );
// }

// export default App;




// 19. Create a button and disable it based on state
// import React, { useState } from "react";

// function App() {
//   const [disabled, setDisabled] = useState(false);

//   return (
//     <div>
//       <button disabled={disabled}>Click me</button>
//       <button onClick={() => setDisabled(!disabled)}>Toggle Disable</button>
//     </div>
//   );
// }

// export default App;



// 20.Display an image using React.
// import React from "react";

// function App() {
//   return (
//     <div>
//       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR
//       REE8abPe509QFyaCMRXaXccT5sbYFg9AoIUuyUttKuPIUI0OZ9HxwOutaCa05JC_6fH2RRABDaBhWMpAhjc
//       7F2h1eyO48Zk9Sru2g2Qmw8A&s=10" alt="Placeholder" />
//     </div>
//   );
// }

// export default App;


// 21.Create a simple component with inline styling.
// import React from "react";

// function App() {
//   return (
//     <p style={{ color: "blue", fontWeight: "bold", fontSize: "20px" }}>
//       Styled Text
//     </p>
//   );
// }

// export default App;





// 22.Apply CSS class to a React component.
// import React from "react";
// import "./App.css";

// function App() {
//   return <p className="highlight">This text uses a CSS class</p>;
// }

// export default App;





// 23.Pass data from parent to child using props.
// import React from "react";

// function Child({ message }) {
//   return <p>Child says: {message}</p>;
// }

// function App() {
//   return <Child message="Hello from parent!" />;
// }

// export default App;








// 24.Display props value inside child component.
// import React from "react";

// function Child({ text }) {
//   return <h3>{text}</h3>;
// }

// function App() {
//   return <Child text="I am receiving props!" />;
// }

// export default App;






// 25.Create multiple components and reuse them.
// import React from "react";

// function Item({ value }) {
//   return <li>{value}</li>;
// }

// function App() {
//   const fruits = ["Apple", "Banana", "Orange"];
//   return (
//     <ul>
//       {fruits.map((f, index) => (
//         <Item key={index} value={f} />
//       ))}
//     </ul>
//   );
// }

// export default App;






// 26. Handle input change using controlled components
// import React, { useState } from "react";

// function App() {
//   const [value, setValue] = useState("");

//   return (
//     <div>
//       <input value={value} onChange={(e) => setValue(e.target.value)} />
//       <p>{value}</p>
//     </div>
//   );
// }

// export default App;





// 27.Create a form with multiple inputs using single state object.
// import React, { useState } from "react";

// function App() {
//   const [form, setForm] = useState({ name: "", email: "" });

//   return (
//     <div>
//       <input
//         placeholder="Name"
//         onChange={(e) => setForm({ ...form, name: e.target.value })}
//       />
//       <input
//         placeholder="Email"
//         onChange={(e) => setForm({ ...form, email: e.target.value })}
//       />
//       <p>{form.name} - {form.email}</p>
//     </div>
//   );
// }

// export default App;









// 28.Validate form fields before submission.
// import React, { useState } from "react";

// function App() {
//   const [name, setName] = useState("");

//   const submit = () => {
//     if (name === "") alert("Name required");
//     else alert("Submitted");
//   };

//   return (
//     <div>
//       <input onChange={(e) => setName(e.target.value)} />
//       <button onClick={submit}>Submit</button>
//     </div>
//   );
// }

// export default App;




// 29.Display error message conditionally for empty input.
// import React, { useState } from "react";

// function App() {
//   const [value, setValue] = useState("");
//   const [error, setError] = useState(false);

//   const submit = () => setError(value === "");

//   return (
//     <div>
//       <input onChange={(e) => setValue(e.target.value)} />
//       <button onClick={submit}>Submit</button>
//       {error && <p style={{ color: "red" }}>Input required</p>}
//     </div>
//   );
// }

// export default App;




// 30.Create a todo list with add functionality.
// import React, { useState } from "react";

// function App() {
//   const [todo, setTodo] = useState("");
//   const [list, setList] = useState([]);

//   return (
//     <div>
//       <input onChange={(e) => setTodo(e.target.value)} />
//       <button onClick={() => setList([...list, todo])}>Add</button>
//       <ul>{list.map((t, i) => <li key={i}>{t}</li>)}</ul>
//     </div>
//   );
// }

// export default App;



// 31.Delete an item from todo list.
// import React, { useState } from "react";

// function App() {
//   const [todos, setTodos] = useState(["Task 1", "Task 2"]);

//   const deleteTodo = (index) => {
//     setTodos(todos.filter((_, i) => i !== index));
//   };

//   return (
//     <ul>
//       {todos.map((t, i) => (
//         <li key={i}>
//           {t}
//           <button onClick={() => deleteTodo(i)}>Delete</button>
//         </li>
//       ))}
//     </ul>
//   );
// }

// export default App;







// 32.Mark todo item as completed.

// import React, { useState } from "react";

// function App() {
//   const [todos, setTodos] = useState([
//     { text: "Task 1", done: false }
//   ]);

//   const toggle = (i) => {
//     setTodos(
//       todos.map((t, index) =>
//         index === i ? { ...t, done: !t.done } : t
//       )
//     );
//   };

//   return (
//     <ul>
//       {todos.map((t, i) => (
//         <li
//           key={i}
//           onClick={() => toggle(i)}
//           style={{ textDecoration: t.done ? "line-through" : "none" }}
//         >
//           {t.text}
//         </li>
//       ))}
//     </ul>
//   );
// }

// export default App;






// 33.Filter completed and pending todos.
// import React, { useState } from "react";

// function App() {
//   const [todos] = useState([
//     { text: "Task 1", done: true },
//     { text: "Task 2", done: false }
//   ]);

//   return (
//     <>
//       <h3>Completed</h3>
//       {todos.filter(t => t.done).map((t, i) => <p key={i}>{t.text}</p>)}

//       <h3>Pending</h3>
//       {todos.filter(t => !t.done).map((t, i) => <p key={i}>{t.text}</p>)}
//     </>
//   );
// }

// export default App;



// 34.Use useEffect to log message on component mount.
// import React, { useEffect } from "react";

// function App() {
//   useEffect(() => {
//     console.log("Component Mounted");
//   }, []);

//   return <h2>Hello</h2>;
// }

// export default App;





// 35.Use useEffect to update document title dynamically.
// import React, { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     document.title = `Count ${count}`;
//   }, [count]);

//   return <button onClick={() => setCount(count + 1)}>+</button>;
// }

// export default App;









// 36.Fetch data from a public API and display it.
// import { useEffect, useState } from "react";

// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then(res => res.json())
//       .then(data => setUsers(data))
//       .catch(err => console.log(err));
//   }, []);

//   return (
//     <div>
//       <h2>User List</h2>

//       {users.map(user => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//     </div>
//   );
// }

// export default App;







// 37.Display loading message while fetching data.
// import { useEffect, useState } from "react";

// function App() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then(res => res.json())
//       .then(data => {
//         setUsers(data);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div>
//       {users.map(u => (
//         <p key={u.id}>{u.name}</p>
//       ))}
//     </div>
//   );
// }

// export default App;







// 38.Handle API error and display error message.
// import { useEffect, useState } from "react";

// function App() {
//   const [users, setUsers] = useState([]);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetch("https://jsonplaceholder4.typicode.com/users")
//       .then(res => {
//         if (!res.ok) throw Error("API Error");
//         return res.json();
//       })
//       .then(data => setUsers(data))
//       .catch(err => setError(err.message));
//   }, []);

//   if (error) return <p>{error}</p>;

//   return (
//     <div>
//       {users.map(u => (
//         <p key={u.id}>{u.name}</p>
//       ))}
//     </div>
//   );
// }

// export default App;







// 39.Render list of users from API response.
// import { useEffect, useState } from "react";

// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then(res => res.json())
//       .then(data => setUsers(data));
//   }, []);

//   return (
//     <div>
//       <h2>User List</h2>
//       {users.map(user => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//     </div>
//   );
// }

// export default App;






// 40.Create a reusable card component.
// function App() {
//   return (
//     <div>
//       <Card title="User 1" />
//       <Card title="User 2" />
//     </div>
//   );
// }

// function Card({ title }) {
//   return (
//     <div style={{ border: "1px solid gray", margin: 5, padding: 10 }}>
//       {title}
//     </div>
//   );
// }

// export default App;













// 41.Pass function from parent to child component.
// function App() {
//   const showAlert = () => alert("Hello from Parent");

//   return <Child clickMe={showAlert} />;
// }

// function Child({ clickMe }) {
//   return <button onClick={clickMe}>Click</button>;
// }

// export default App;





// 42.Update parent state from child component.
// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <>
//       <h2>{count}</h2>
//       <Child add={() => setCount(prev => prev + 1)} />
//     </>
//   );
// }

// function Child({ add }) {
//   return <button onClick={add}>+</button>;
// }

// export default App;


// 43.Create a simple search filter for a list.
// import { useState } from "react";

// function App() {
//   const [search, setSearch] = useState("");
//   const users = ["Ram", "Sam", "Ravi"];

//   return (
//     <>
//       <input
//         placeholder="Search"
//         onChange={e => setSearch(e.target.value)}
//       />

//       {users
//         .filter(u => u.toLowerCase().includes(search.toLowerCase()))
//         .map(u => (
//           <p key={u}>{u}</p>
//         ))}
//     </>
//   );
// }

// export default App;






// 44.Use key properly while rendering lists.
// function App() {
//   const fruits = ["Apple", "Banana", "Orange"];

//   return (
//     <div>
//       <h2>Fruit List</h2>

//       {fruits.map((fruit) => (
//         <p key={fruit}>{fruit}</p>
//       ))}
//     </div>
//   );
// }

// export default App;





// 45.Show or hide modal component.
// import { useState } from "react";

// function App() {
//   const [showModal, setShowModal] = useState(false);

//   const toggleModal = () => {
//     setShowModal(prev => !prev);
//   };

//   return (
//     <div>
//       <button onClick={toggleModal}>
//         {showModal ? "Hide Modal" : "Show Modal"}
//       </button>

//       {showModal && (
//         <div style={{ border: "1px solid black", padding: 10, marginTop: 10 }}>
//           <h3>Modal Title</h3>
//           <p>This is modal content</p>
//           <button onClick={toggleModal}>Close</button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;





// 46.Create tabs using React state.
// import { useState } from "react";

// function App() {
//   const [tab, setTab] = useState("home");

//   return (
//     <>
//       <button onClick={() => setTab("home")}>Home</button>
//       <button onClick={() => setTab("about")}>About</button>

//       {tab === "home" && <p>Home Content</p>}
//       {tab === "about" && <p>About Content</p>}
//     </>
//   );
// }

// export default App;







// 47.Implement simple pagination logic.
// import { useState } from "react";

// function App() {
//   const items = ["A", "B", "C", "D", "E"];
//   const [page, setPage] = useState(1);

//   const pageSize = 2;
//   const start = (page - 1) * pageSize;

//   return (
//     <>
//       {items.slice(start, start + pageSize).map(item => (
//         <p key={item}>{item}</p>
//       ))}
//       <button onClick={() => setPage(page + 1)}>Next</button>
//     </>
//   );
// }

// export default App;






// 48.Use useRef to focus an input field.
// import { useRef } from "react";

// function App() {
//   const inputRef = useRef(null);

//   return (
//     <>
//       <input ref={inputRef} />
//       <button onClick={() => inputRef.current.focus()}>Focus</button>
//     </>
//   );
// }

// export default App;






// 49.Prevent unnecessary re-render using proper state updates.
// import { useState } from "react";

// function Counter() {
//   const [count, setCount] = useState(0);

//   function increment() {
//     setCount(prevCount => prevCount + 1); // ✅ safe update
//   }

//   return (
//     <div>
//       <h3>{count}</h3>
//       <button onClick={increment}>+</button>
//     </div>
//   );
// }

// export default Counter;







// 50.Split a large component into smaller reusable components.
// function App() {
//   return (
//     <>
//       <Header title="My App" />
//       <Content text="Main Content" />
//       <Footer year={2026} />
//     </>
//   );
// }

// function Header({ title }) {
//   return <h1>{title}</h1>;
// }

// function Content({ text }) {
//   return <p>{text}</p>;
// }

// function Footer({ year }) {
//   return <small>© {year}</small>;
// }

// export default App;


// -----------------------------------------------------


// 24.1.25 Task 1 - 10

// import { useState } from "react";
// import "./App.css";
// import Welcome from "./components/24.1.26 task 50/Welcome";
// import Profilecard from "./components/24.1.26 task 50/Profilecard";
// import Counter from "./components/24.1.26 task 50/Counter";
// import TodayDate from "./components/24.1.26 task 50/Date";
// import Toggle from "./components/24.1.26 task 50/Toggle";
// import Input from "./components/24.1.26 task 50/Input";
// import Color from "./components/24.1.26 task 50/Color";
// import Fruits from "./components/24.1.26 task 50/Fruits";
// import Boolean from "./components/24.1.26 task 50/Boolean";
// import ClickCounter from "./components/24.1.26 task 50/ClickCounter";

// function App() {
//   const [task, setTask] = useState(null);

//   const renderTask = () => {
//     switch (task) {
//       case 1: return <Welcome />;
//       case 2: return <Profilecard />;
//       case 3: return <Counter />;
//       case 4: return <TodayDate />;
//       case 5: return <Toggle />;
//       case 6: return <Input />;
//       case 7: return <Color />;
//       case 8: return <Fruits />;
//       case 9: return <Boolean />;
//       case 10: return <ClickCounter />;
//       default: return <p>Select a task</p>;
//     }
//   };

//   return (
//     <div>
//       <h2>React 10 Tasks</h2>

//       {[...Array(10)].map((_, i) => (
//         <button
//           key={i}
//           onClick={() => setTask(i + 1)}
//           style={{ margin: "5px" }}
//         >
//           Task {i + 1}
//         </button>
//       ))}

//       <hr />
//       {renderTask()}
//     </div>
//   );
// }

// export default App;


// 24.1.25 Task 11 - 30
// import "./App.css";
// import { useState } from "react";

// import Task11Button from "./components/24.1.26 task 50/Task11Button";
// import Task12Checkbox from "./components/24.1.26 task 50/Task12Checkbox";
// import Task13Age from "./components/24.1.26 task 50/Task13Age";
// import Task14Like from "./components/24.1.26 task 50/Task14Like";
// import Header from "./components/24.1.26 task 50/Header";
// import Footer from "./components/24.1.26 task 50/Footer";
// import Task16Image from "./components/24.1.26 task 50/Task16Image";
// import Task17Greeting from "./components/24.1.26 task 50/Task17Greeting";
// import Task18Students from "./components/24.1.26 task 50/Task18Students";
// import Task19Loading from "./components/24.1.26 task 50/Task19Loading";
// import Task20Calculator from "./components/24.1.26 task 50/Task20Calculator";
// import Task21Todo from "./components/24.1.26 task 50/Task21Todo";
// import Task22Form from "./components/24.1.26 task 50/Task22Form";
// import Task23Password from "./components/24.1.26 task 50/Task23Password";
// import Task24Search from "./components/24.1.26 task 50/Task24Search";
// import Task25CharCount from "./components/24.1.26 task 50/Task25CharCount";
// import Task26Login from "./components/24.1.26 task 50/Task26Login";
// import Task27Theme from "./components/24.1.26 task 50/Task27Theme";
// import Task28Dropdown from "./components/24.1.26 task 50/Task28Dropdown";
// import Task29Complete from "./components/24.1.26 task 50/Task29Complete";
// import Task30Tabs from "./components/24.1.26 task 50/Task30Tabs";
// function App() {
//   const [task, setTask] = useState(null);

//   const renderTask = () => {
//     switch (task) {
//       case 11: return <Task11Button />;
//       case 12: return <Task12Checkbox />;
//       case 13: return <Task13Age />;
//       case 14: return <Task14Like />;
//       case 15: return (
//   <div>
//   <Header/>
//   <p>Main Content goes here</p>
//   <Footer/>
//   </div>
// );
//       case 16: return <Task16Image />;
//       case 17: return <Task17Greeting />;
//       case 18: return <Task18Students />;
//       case 19: return <Task19Loading />;
//       case 20: return <Task20Calculator />;
//       case 21: return <Task21Todo />;
//       case 22: return <Task22Form />;
//       case 23: return <Task23Password />;
//       case 24: return <Task24Search />;
//       case 25: return <Task25CharCount />;
//       case 26: return <Task26Login />;
//       case 27: return <Task27Theme />;
//       case 28: return <Task28Dropdown />;
//       case 29: return <Task29Complete />;
//       case 30: return <Task30Tabs />;
//       default: return <p>Select a task</p>;
//     }
//   };

//   return (
//     <div>
//       <h1>React 11 to 30 Task</h1>
//       {[...Array(20)].map((_, i) => (
//         <button key={i} onClick={() => setTask(i + 11)}
//         style={{ margin: "5px" }}>
//           Task {i + 11}
//         </button>
//       ))}
//       <hr />
//       {renderTask()}

//       </div>
//   );
// }

// export default App;





// 24.1.25 Task 31 - 50
// import { useState } from "react";
// import "./App.css";

// import Task31Modal from "./components/24.1.26 task 50/Task31Modal";
// import Task32StarRating from "./components/24.1.26 task 50/Task32StarRating";
// import Task33FormReset from "./components/24.1.26 task 50/Task33FormReset";
// import Card from "./components/24.1.26 task 50/Task34Card";
// import Task35Gallery from "./components/24.1.26 task 50/Task35Gallery";
// import Task36RerenderCount from "./components/24.1.26 task 50/Task36RerenderCount";
// import Task37Notification from "./components/24.1.26 task 50/Task37Notification";
// import Task38DisableSubmit from "./components/24.1.26 task 50/Task38DisableSubmit ";
// import Task39Accordion from "./components/24.1.26 task 50/Task39Accordion";
// import Task40Dropdown from "./components/24.1.26 task 50/Task40Dropdown";
// import Task41Notes from "./components/24.1.26 task 50/Task41Notes";
// import Task42Cart from "./components/24.1.26 task 50/Task42Cart";
// import Task43BMI from "./components/24.1.26 task 50/Task43BMI";
// import Task44WeatherUI from "./components/24.1.26 task 50/Task44WeatherUI";
// import Task45Timer from "./components/24.1.26 task 50/Task45Timer";
// import Task46Wizard from "./components/24.1.26 task 50/Task46Wizard";
// import Task47EmojiFeedback from "./components/24.1.26 task 50/Task47EmojiFeedback";
// import Task48Dashboard from "./components/24.1.26 task 50/Task48Dashboard";
// import Task49Quiz from "./components/24.1.26 task 50/Task49Quiz";
// import Task50Layout from "./components/24.1.26 task 50/Task50Layout";
// export default function App() {
//   const [task, setTask] = useState(null);

//   const renderTask = () => {
//     switch (task) {
//       case 31: return <Task31Modal />;
//       case 32: return <Task32StarRating />;
//       case 33: return <Task33FormReset />;
//       case 34: return (<div style={{ display: "flex", gap: "10px" }}>
//             <Card title="React" description="UI Library" />
//             <Card title="JavaScript" description="Programming Language" />
//             <Card title="CSS" description="Styling" />
//         </div>
//     );
//       case 35: return <Task35Gallery />;
//       case 36: return <Task36RerenderCount />;
//       case 37: return <Task37Notification />;
//       case 38: return <Task38DisableSubmit />;
//       case 39: return <Task39Accordion />;
//       case 40: return <Task40Dropdown />;
//       case 41: return <Task41Notes />;
//       case 42: return <Task42Cart />;
//       case 43: return <Task43BMI />;
//       case 44: return <Task44WeatherUI />;
//       case 45: return <Task45Timer />;
//       case 46: return <Task46Wizard />;
//       case 47: return <Task47EmojiFeedback />;
//       case 48: return <Task48Dashboard />;
//       case 49: return <Task49Quiz />;
//       case 50: return <Task50Layout />;
//       default: return <p>Select a task</p>;
//     }
//   };

//   return (
//     <div>
//       <h2>React Tasks 31–50</h2>
//       {[...Array(20)].map((_, i) => (
//         <button key={i} onClick={() => setTask(i + 31)}>
//           Task {i + 31}
//         </button>
//       ))}
//       <hr />
//       {renderTask()}
//     </div>
//   );
// }




// 26.1.25 Task 1 - 20
// import { useState } from "react";
// import "./App.css";

// import Task1Todo from "./components/26.1.26 task 50/Task1Todo.JSX";
// import Task2Login from "./components/26.1.26 task 50/Task2Login";
// import Task3SearchableList from "./components/26.1.26 task 50/Task3SearchableList";
// import Task4CounterUndoRedo from "./components/26.1.26 task 50/Task4CounterUndoRedo";
// import Task5ThemeSwitcher from "./components/26.1.26 task 50/Task5ThemeSwitcher";
// import Task6Modal from "./components/26.1.26 task 50/Task6Modal";
// import Task7Pagination from "./components/26.1.26 task 50/Task7Pagination";
// import Task8FormValidation from "./components/26.1.26 task 50/Task8FormValidation";
// import Task9Tabs from "./components/26.1.26 task 50/Task9Tabs";
// import Task10StarRating from "./components/26.1.26 task 50/Task10StarRating";
// import Task11ShoppingCart from "./components/26.1.26 task 50/Task11ShoppingCart";
// import Task12PasswordStrength from "./components/26.1.26 task 50/t12";
// import Task13Timer from "./components/26.1.26 task 50/t13";
// import Task14Accordion from "./components/26.1.26 task 50/t14";
// import Task15Dropdown from "./components/26.1.26 task 50/t15";
// import Task16Input from "./components/26.1.26 task 50/t16";
// import Task17Notification from "./components/26.1.26 task 50/t17";
// import Task18ControlledForm from "./components/26.1.26 task 50/t18";
// import Task19Highlight from "./components/26.1.26 task 50/t19";
// import Task20Sidebar from "./components/26.1.26 task 50/t20";

// export default function App() {
//   const [task, setTask] = useState(null);
//   const renderTask = () => {
//     switch (task) {
//       case 1: return <Task1Todo />;
//       case 2: return <Task2Login />;
//       case 3: return <Task3SearchableList />;
//       case 4: return <Task4CounterUndoRedo />;
//       case 5: return <Task5ThemeSwitcher />;
//       case 6: return <Task6Modal />;
//       case 7: return <Task7Pagination />;
//       case 8: return <Task8FormValidation />;
//       case 9: return <Task9Tabs />;
//       case 10: return <Task10StarRating />;
//       case 11: return <Task11ShoppingCart />;
//       case 12: return <Task12PasswordStrength />;
//       case 13: return <Task13Timer />;
//       case 14: return <Task14Accordion />;
//       case 15: return <Task15Dropdown />;
//       case 16: return <Task16Input />;
//       case 17: return <Task17Notification />;
//       case 18: return <Task18ControlledForm />;
//       case 19: return <Task19Highlight />;
//       case 20: return <Task20Sidebar />;
//       default: return <p>Select a Task</p>
//     }
//   }


//   return (
//     <div>
//       <h2>React Tasks 1–50</h2>
//       {[...Array(20)].map((value, i) => (
//         <button key={i} onClick={() => setTask(i + 1)} >Task {i + 1}</button>

//       ))}
//       <hr />
//       {renderTask()}
//     </div>
//   );

// }



// 26.1.25 Task 21 - 50
// import { useState, useEffect } from "react";
// import "./App.css";


// export default function App() {
//   const [task, setTask] = useState(null);

//   const renderTask = () => {
//     switch (task) {
//       case 21: return <Dashboard />;
//       case 22: return <CharCounter />;
//       case 23: return <FileUpload />;
//       case 24: return <SelectAll />;
//       case 25: return <Stepper />;
//       case 26: return <Currency />;
//       case 27: return <ToggleSwitch />;
//       case 28: return <SortList />;
//       case 29: return <Quiz />;
//       case 30: return <Buttons />;
//       case 31: return <SearchFilter />;
//       case 32: return <Table />;
//       case 33: return <Countdown />;
//       case 34: return <ResetForm />;
//       case 35: return <LikeDislike />;
//       case 36: return <Loader />;
//       case 37: return <Tooltip />;
//       case 38: return <Breadcrumb />;
//       case 39: return <Carousel />;
//       case 40: return <Navbar />;
//       case 41: return <Notes />;
//       case 42: return <Auth />;
//       case 43: return <PasswordToggle />;
//       case 44: return <ProductCard name="Phone" price="₹20,000" />;
//       case 45: return <SearchHistory />;
//       case 46: return <ConfirmModal />;
//       case 47: return <Formatter />;
//       case 48: return <ColorPicker />;
//       case 49: return <Expense />;
//       case 50: return <MiniApp />;
//       default: return <p>Select a task</p>;
//     }
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       {[...Array(30)].map((_, i) => (
//         <button key={i} onClick={() => setTask(i + 21)} style={{ margin: 4 }}>
//           Task {i + 21}
//         </button>
//       ))}
//       <hr />
//       {renderTask()}
//     </div>
//   );
// }

// // 21
// function Dashboard() {
//   return (
//     <>
//       <h1>21.Simple Dashboard</h1>
//       <div>Users: 120 | Sales: 80 | Revenue: ₹50k</div>
//     </>
//   );
// }

// // 22
// function CharCounter() {
//   const [text, setText] = useState("");
//   return (
//     <>
//       <h1>22.Character Counter</h1>
//       <textarea maxLength={20} onChange={e => setText(e.target.value)} />
//       <p>{text.length}/20</p>
//     </>
//   );
// }

// // 23
// function FileUpload() {
//   const [img, setImg] = useState(null);
//   return (
//     <>
//       <h1>23.File Upload Preview</h1>
//       <input type="file" onChange={e => setImg(URL.createObjectURL(e.target.files[0]))} />
//       {img && <img src={img} width={100} />}
//     </>
//   );
// }

// // 24
// function SelectAll() {
//   const items = ["A", "B", "C"];
//   const [checked, setChecked] = useState([]);
//   return (
//     <>
//       <h1>24.Select All</h1>
//       <input type="checkbox" onChange={e => setChecked(e.target.checked ? items : [])} /> Select All
//       {items.map(i => (
//         <div key={i}>
//           <input type="checkbox" checked={checked.includes(i)} /> {i}
//         </div>
//       ))}
//     </>
//   );
// }

// // 25
// export function Stepper() {
//   const [step, setStep] = useState(1);

//   const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
//   const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

//   return (
//     <div>
//       <h1>25. Stepper Component (Multi-Step Form)</h1>
//       <p>Step {step} of 3</p>

//       {step === 1 && (
//         <div>
//           <label>
//             Name: <input type="text" placeholder="Enter your name" />
//           </label>
//         </div>
//       )}

//       {step === 2 && (
//         <div>
//           <label>
//             Email: <input type="email" placeholder="Enter your email" />
//           </label>
//         </div>
//       )}

//       {step === 3 && (
//         <div>
//           <label>
//             Password: <input type="password" placeholder="Enter password" />
//           </label>
//         </div>
//       )}

//       <div style={{ marginTop: 10 }}>
//         <button onClick={prevStep} disabled={step === 1} style={{ marginRight: 5 }}>
//           Previous
//         </button>
//         <button onClick={nextStep} disabled={step === 3}>
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }


// // 26
// function Currency() {
//   const [amt, setAmt] = useState(1);
//   return (
//     <>
//       <h1>26.Currency Converter</h1>
//       <input type="number" onChange={e => setAmt(e.target.value)} /> USD = {amt * 83} INR
//     </>
//   );
// }

// // 27
// function ToggleSwitch() {
//   const [on, setOn] = useState(false);
//   return (
//     <>
//       <h1>27.Toggle Switch</h1>
//       <button onClick={() => setOn(!on)}>{on ? "ON" : "OFF"}</button>
//     </>
//   );
// }

// // 28
// function SortList() {
//   const [list, setList] = useState(["Banana", "Apple", "Orange"]);
//   return (
//     <>
//       <h1>28.Sort List</h1>
//       <button onClick={() => setList([...list].sort())}>A-Z</button>
//       <button onClick={() => setList([...list].sort().reverse())}>Z-A</button>
//       <ul>{list.map(i => <li key={i}>{i}</li>)}</ul>
//     </>
//   );
// }

// // 29

// export function Quiz() {
//   const questions = [
//     { q: "Capital of India?", options: ["Mumbai", "Delhi", "Chennai"], answer: "Delhi" },
//     { q: "Language for web?", options: ["Java", "Python", "JS"], answer: "JS" },
//     { q: "5 + 7?", options: ["10", "12", "11"], answer: "12" },
//   ];

//   const [i, setI] = useState(0);
//   const [score, setScore] = useState(0);

//   const select = (opt) => {
//     if (opt === questions[i].answer) setScore(score + 1);
//     setI(i + 1);
//   }

//   if (i >= questions.length) return <h1>29. Quiz Score: {score}/{questions.length}</h1>

//   return (
//     <div>
//       <h1>29. Simple Quiz</h1>
//       <p>{questions[i].q}</p>
//       {questions[i].options.map(opt => (
//         <button key={opt} onClick={() => select(opt)} style={{ margin: 4 }}>{opt}</button>
//       ))}
//     </div>
//   );
// }


// // 30
// import React from "react";

// export function Button({ text, variant = "primary", onClick }) {
//   const styles = {
//     primary: { backgroundColor: "#4caf50", color: "white", padding: "8px 16px", margin: 4, border: "none", borderRadius: 4 },
//     secondary: { backgroundColor: "#2196f3", color: "white", padding: "8px 16px", margin: 4, border: "none", borderRadius: 4 },
//     danger: { backgroundColor: "#f44336", color: "white", padding: "8px 16px", margin: 4, border: "none", borderRadius: 4 },
//   };

//   return (
//     <button style={styles[variant]} onClick={onClick}>
//       {text}
//     </button>
//   );
// }

// export function Buttons() {
//   return (
//     <div>
//       <h1>30. Reusable Button Component with Variants</h1>
//       <Button text="Primary" variant="primary" onClick={() => alert("Primary clicked")} />
//       <Button text="Secondary" variant="secondary" onClick={() => alert("Secondary clicked")} />
//       <Button text="Danger" variant="danger" onClick={() => alert("Danger clicked")} />
//     </div>
//   );
// }


// // 31
// function SearchFilter() {
//   const [q, setQ] = useState("");
//   const data = ["React", "Vue", "Angular"];
//   return (
//     <>
//       <h1>31.Search Filter</h1>
//       <input onChange={e => setQ(e.target.value)} />
//       <ul>{data.filter(d => d.includes(q)).map(d => <li key={d}>{d}</li>)}</ul>
//     </>
//   );
// }

// // 32
// export function Table() {
//   const [showAge, setShowAge] = useState(true);
//   const data = [
//     { name: "Alice", age: 25, city: "Delhi" },
//     { name: "Bob", age: 30, city: "Mumbai" },
//     { name: "Charlie", age: 28, city: "Chennai" },
//   ];
//   return (
//     <div>
//       <h1>32. Data Table with Hide/Show Column</h1>
//       <button onClick={() => setShowAge(!showAge)}>
//         {showAge ? "Hide" : "Show"} Age
//       </button>
//       <table border="1" cellPadding="5" style={{ marginTop: 10 }}>
//         <thead>
//           <tr>
//             <th>Name</th>
//             {showAge && <th>Age</th>}
//             <th>City</th>
//           </tr>
//         </thead>
//         <tbody>
//           {data.map((d, i) => (
//             <tr key={i}>
//               <td>{d.name}</td>
//               {showAge && <td>{d.age}</td>}
//               <td>{d.city}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }


// // 33
// function Countdown() {
//   const [t, setT] = useState(10);
//   useEffect(() => {
//     if (t > 0) setTimeout(() => setT(t - 1), 1000);
//   }, [t]);
//   return <h1>33.Countdown: {t}</h1>;
// }

// // 34
// function ResetForm() {
//   const [v, setV] = useState("");
//   return (
//     <>
//       <h1>34.Form Reset</h1>
//       <input value={v} onChange={e => setV(e.target.value)} />
//       <button onClick={() => setV("")}>Clear</button>
//     </>
//   );
// }

// // 35
// function LikeDislike() {
//   const [l, setL] = useState(0);
//   const [d, setD] = useState(0);
//   return (
//     <>
//       <h1>35.Like Dislike</h1>
//       <button onClick={() => setL(l + 1)}>Like {l}</button>
//       <button onClick={() => setD(d + 1)}>Dislike {d}</button>
//     </>
//   );
// }

// // 36
// function Loader() {
//   const [load, setLoad] = useState(true);
//   useEffect(() => { setTimeout(() => setLoad(false), 2000); }, []);
//   return <h1>36.{load ? "Loading..." : "Done"}</h1>;
// }

// // 37
// function Tooltip() {
//   return <h1 title="Hello">37.Hover me</h1>;
// }

// // 38
// export function Breadcrumb() {
//   const path = ["Home", "Products", "Mobile"];

//   return (
//     <div>
//       <h1>38. Dynamic Breadcrumb Navigation</h1>
//       <nav>
//         {path.map((p, i) => (
//           <span key={i}>
//             {p} {i < path.length - 1 && " / "}
//           </span>
//         ))}
//       </nav>
//     </div>
//   );
// }

// // 39
// import img1 from "./img1.png";
// import img2 from "./img2.png";
// import img3 from "./img3.png";

// function Carousel() {
//   const imgs = [img1, img2, img3];
//   const [i, setI] = useState(0);
//   return (
//     <>
//       <h1>39.Carousel</h1>
//       <button onClick={() => setI((i + 1) % imgs.length)}>Next</button>
//       <p>{imgs[i]}</p>
//     </>
//   );
// }

// // 40
// export function Navbar() {
//   const [open, setOpen] = useState(false);
//   const links = ["Home", "About", "Services", "Contact"];

//   return (
//     <div>
//       <h1>40. Responsive Navbar with Toggle Menu</h1>
//       <nav style={{ border: "1px solid #ccc", padding: "10px" }}>
//         <button onClick={() => setOpen(!open)}>
//           {open ? "Close Menu" : "Open Menu"}
//         </button>

//         {open && (
//           <ul style={{ listStyle: "none", padding: 0, marginTop: 10 }}>
//             {links.map((link) => (
//               <li key={link} style={{ margin: "5px 0" }}>
//                 {link}
//               </li>
//             ))}
//           </ul>
//         )}
//       </nav>
//     </div>
//   );
// }


// // 41
// export function Notes() {
//   const [note, setNote] = useState("");
//   const [notes, setNotes] = useState([]);

//   // Load notes from localStorage on mount
//   useEffect(() => {
//     const stored = JSON.parse(localStorage.getItem("notes") || "[]");
//     setNotes(stored);
//   }, []);

//   // Save notes to localStorage whenever notes change
//   useEffect(() => {
//     localStorage.setItem("notes", JSON.stringify(notes));
//   }, [notes]);

//   const addNote = () => {
//     if (note.trim() === "") return;
//     setNotes([...notes, note]);
//     setNote("");
//   };

//   const deleteNote = (index) => {
//     setNotes(notes.filter((_, i) => i !== index));
//   };

//   return (
//     <div>
//       <h1>41. Notes App using localStorage</h1>
//       <input
//         type="text"
//         placeholder="Enter note"
//         value={note}
//         onChange={(e) => setNote(e.target.value)}
//       />
//       <button onClick={addNote}>Add</button>
//       <ul>
//         {notes.map((n, i) => (
//           <li key={i}>
//             {n} <button onClick={() => deleteNote(i)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
// // 42

// export function Auth() {
//   const [user, setUser] = useState(null);

//   const login = () => {
//     // Mock user: admin / 1234
//     setUser({ name: "admin" });
//   };

//   const logout = () => setUser(null);

//   return (
//     <div>
//       <h1>42. Simple Auth (Mock User)</h1>
//       {user ? (
//         <div>
//           <p>Welcome, {user.name}!</p>
//           <button onClick={logout}>Logout</button>
//         </div>
//       ) : (
//         <button onClick={login}>Login as Admin</button>
//       )}
//     </div>
//   );
// }

// // 43
// function PasswordToggle() {
//   const [s, setS] = useState(false);
//   return (
//     <>
//       <h1>43.Password Toggle</h1>
//       <input type={s ? "text" : "password"} />
//       <button onClick={() => setS(!s)}>Show</button>
//     </>
//   );
// }

// // 44
// export function ProductCard({ name, price, description }) {
//   return (
//     <div style={{ border: "1px solid #ccc", padding: 10, margin: 5, borderRadius: 5 }}>
//       <h2>{name}</h2>
//       <p>{description || "No description available"}</p>
//       <h3>{price}</h3>
//       <button>Add to Cart</button>
//     </div>
//   );
// }

// export function ProductCardExample() {
//   return (
//     <div>
//       <h1>44. Product Card Layout</h1>
//       <ProductCard name="Smartphone" price="₹20,000" description="A cool phone" />
//       <ProductCard name="Laptop" price="₹50,000" />
//     </div>
//   );
// }

// // 45

// export function SearchHistory() {
//   const [query, setQuery] = useState("");
//   const [history, setHistory] = useState([]);

//   const search = () => {
//     if (!query) return;
//     setHistory([query, ...history]);
//     setQuery("");
//   };

//   return (
//     <div>
//       <h1>45. Search History</h1>
//       <input
//         type="text"
//         placeholder="Search..."
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//       />
//       <button onClick={search}>Search</button>

//       <h3>History:</h3>
//       <ul>
//         {history.map((q, i) => (
//           <li key={i}>{q}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// // 46
// export function Modal({ message, onConfirm, onCancel }) {
//   return (
//     <div
//       style={{
//         position: "fixed",
//         top: 0, left: 0, right: 0, bottom: 0,
//         backgroundColor: "rgba(0,0,0,0.5)",
//         display: "flex", justifyContent: "center", alignItems: "center"
//       }}
//     >
//       <div style={{ backgroundColor: "white", padding: 20, borderRadius: 5 }}>
//         <p>{message}</p>
//         <button onClick={onConfirm} style={{ marginRight: 10 }}>Yes</button>
//         <button onClick={onCancel}>No</button>
//       </div>
//     </div>
//   );
// }

// export function ConfirmModal() {
//   const [show, setShow] = useState(false);

//   const handleDelete = () => {
//     alert("Deleted!");
//     setShow(false);
//   };

//   return (
//     <div>
//       <h1>46. Reusable Modal Confirmation</h1>
//       <button onClick={() => setShow(true)}>Delete Item</button>
//       {show && (
//         <Modal
//           message="Are you sure you want to delete?"
//           onConfirm={handleDelete}
//           onCancel={() => setShow(false)}
//         />
//       )}
//     </div>
//   );
// }


// // 47

// export function Formatter() {
//   const [text, setText] = useState("");

//   return (
//     <div>
//       <h1>47. Text Formatter</h1>
//       <textarea
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         rows={4}
//         cols={40}
//         placeholder="Enter text here..."
//       />
//       <div style={{ marginTop: 10 }}>
//         <button onClick={() => setText(text.toUpperCase())} style={{ marginRight: 5 }}>
//           UPPERCASE
//         </button>
//         <button onClick={() => setText(text.toLowerCase())} style={{ marginRight: 5 }}>
//           lowercase
//         </button>
//         <button onClick={() => setText("")}>Clear</button>
//       </div>
//       <p style={{ marginTop: 10 }}>Output: {text}</p>
//     </div>
//   );
// }


// // 48

// export function ColorPicker() {
//   const [color, setColor] = useState("red");

//   return (
//     <div>
//       <h1 style={{ color }}>48. Color Picker Mini App</h1>
//       <button onClick={() => setColor("red")} style={{ margin: 4 }}>Red</button>
//       <button onClick={() => setColor("green")} style={{ margin: 4 }}>Green</button>
//       <button onClick={() => setColor("blue")} style={{ margin: 4 }}>Blue</button>
//       <button onClick={() => setColor("orange")} style={{ margin: 4 }}>Orange</button>
//     </div>
//   );
// }

// // 49

// export function Expense() {
//   const [amount, setAmount] = useState("");
//   const [total, setTotal] = useState(0);

//   const addExpense = () => {
//     const val = parseFloat(amount);
//     if (!isNaN(val)) {
//       setTotal(total + val);
//       setAmount("");
//     }
//   };

//   return (
//     <div>
//       <h1>49. Simple Expense Tracker</h1>
//       <input
//         type="number"
//         placeholder="Enter amount"
//         value={amount}
//         onChange={(e) => setAmount(e.target.value)}
//       />
//       <button onClick={addExpense} style={{ marginLeft: 5 }}>Add</button>
//       <p>Total Expenses: ₹{total}</p>
//     </div>
//   );
// }


// // 50
// export function MiniApp() {
//   const [item, setItem] = useState("");
//   const [list, setList] = useState([]);
//   const [filter, setFilter] = useState("");

//   const addItem = () => {
//     if (item.trim() !== "") {
//       setList([...list, item.trim()]);
//       setItem("");
//     }
//   };

//   const filtered = list.filter((i) => i.toLowerCase().includes(filter.toLowerCase()));

//   return (
//     <div>
//       <h1>50. Mini App (Form + List + Filter)</h1>

//       <input
//         type="text"
//         placeholder="Add item..."
//         value={item}
//         onChange={(e) => setItem(e.target.value)}
//       />
//       <button onClick={addItem} style={{ marginLeft: 5 }}>Add</button>

//       <br /><br />

//       <input
//         type="text"
//         placeholder="Filter items..."
//         value={filter}
//         onChange={(e) => setFilter(e.target.value)}
//       />

//       <ul>
//         {filtered.map((i, idx) => (
//           <li key={idx}>{i}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }


// import Hello from "./components/27.1.26 task 50/t1";
// function App()
// {
//   return(
//     <Hello/>)
  
// }
// export default App;


import * as Tasks from "./components/27.1.26 task 50/Tasks";
import "./App.css";
function App() {
  return (
    <>
      <Tasks.Task1 />
      <Tasks.Task2 />
      <Tasks.Task3 />
      <Tasks.Task4 />
      <Tasks.Task5 />
      <Tasks.Task6 />
      <Tasks.Task7 />
      <Tasks.Task8 />
      <Tasks.Task9 />
      <Tasks.Task10 />
      <Tasks.Task11 />
      <Tasks.Task12 />
      <Tasks.Task13 />
      <Tasks.Task14 />
      <Tasks.Task15 />
      <Tasks.Task16 />
      <Tasks.Task17 />
      <Tasks.Task18 />
      <Tasks.Task19 />
      <Tasks.Task20 />
      <Tasks.Task21 />
      <Tasks.Task22 />
      <Tasks.Task23 />
      <Tasks.Task24 />
      <Tasks.Task25 />
      <Tasks.Task26 />
      <Tasks.Task27 />
      <Tasks.Task28 />
      <Tasks.Task29 />
      <Tasks.Task30 />
      <Tasks.Task31 />
      <Tasks.Task32 />
      <Tasks.Task33 />
      <Tasks.Task34 />
      <Tasks.Task35 />
      <Tasks.Task36 />
      <Tasks.Task37 />
      <Tasks.Task38 />
      <Tasks.Task39 />
      <Tasks.Task40 />
      <Tasks.Greeting name="Saranya" />
      <Tasks.Task42 />
      <Tasks.Task43 />
      <Tasks.Task44 />
      <Tasks.Task45 />
      <Tasks.Task46 />
      <Tasks.Task47 />
      <Tasks.Task48 />
      <Tasks.Task49 />
      <Tasks.Task50 />
    </>
  );
}

export default App;

