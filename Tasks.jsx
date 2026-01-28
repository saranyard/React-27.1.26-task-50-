import { useState } from "react";

/* 1 */
export const Task1 = () => (
  <div>
    <h1>1. Display Hello React</h1>
    <p>Hello React</p>
  </div>
);

/* 2 */
export const Task2 = () => (
  <div>
    <h1>2. Functional component message</h1>
    <p>This is a functional component</p>
  </div>
);

/* 3 */
export const Task3 = () => (
  <div>
    <h1>3. Display your name</h1>
    <p>Saranya</p>
  </div>
);

/* 4 */
export const Task4 = () => (
  <div>
    <h1>4. Today's date</h1>
    <p>{new Date().toDateString()}</p>
  </div>
);

/* 5 */
export const Task5 = () => (
  <div>
    <h1>5. Button with text</h1>
    <button>Click</button>
    <p>Hello</p>
  </div>
);

/* 6 */
export const Task6 = () => {
  const [text, setText] = useState("Hello");
  return (
    <div>
      <h1>6. Change text</h1>
      <button onClick={() => setText("Changed")}>Change</button>
      <p>{text}</p>
    </div>
  );
};

/* 7 */
export const Task7 = () => {
  const [show, setShow] = useState(true);
  return (
    <div>
      <h1>7. Show / Hide text</h1>
      <button onClick={() => setShow(!show)}>Toggle</button>
      {show && <p>Hello</p>}
    </div>
  );
};

/* 8 */
export const Task8 = () => {
  const [num] = useState(10);
  return (
    <div>
      <h1>8. Display number</h1>
      <p>{num}</p>
    </div>
  );
};

/* 9 */
export const Task9 = () => {
  const [num, setNum] = useState(0);
  return (
    <div>
      <h1>9. Increase number</h1>
      <button onClick={() => setNum(num + 1)}>+</button>
      <p>{num}</p>
    </div>
  );
};

/* 10 */
export const Task10 = () => {
  const [num, setNum] = useState(0);
  return (
    <div>
      <h1>10. Decrease number</h1>
      <button onClick={() => setNum(num - 1)}>-</button>
      <p>{num}</p>
    </div>
  );
};

/* 11 */
export const Task11 = () => {
  const [num, setNum] = useState(5);
  return (
    <div>
      <h1>11. Reset number</h1>
      <button onClick={() => setNum(0)}>Reset</button>
      <p>{num}</p>
    </div>
  );
};

/* 12 */
export const Task12 = () => (
  <div>
    <h1>12. Input field</h1>
    <input />
  </div>
);

/* 13 */
export const Task13 = () => {
  const [val, setVal] = useState("");
  return (
    <div>
      <h1>13. Show input value</h1>
      <input onChange={(e) => setVal(e.target.value)} />
      <p>{val}</p>
    </div>
  );
};

/* 14 */
export const Task14 = () => {
  const [val, setVal] = useState("");
  return (
    <div>
      <h1>14. Clear input</h1>
      <input value={val} onChange={(e) => setVal(e.target.value)} />
      <button onClick={() => setVal("")}>Clear</button>
    </div>
  );
};

/* 15 */
export const Task15 = () => {
  const [text, setText] = useState("");
  return (
    <div>
      <h1>15. Uppercase</h1>
      <input onChange={(e) => setText(e.target.value)} />
      <p>{text.toUpperCase()}</p>
    </div>
  );
};

/* 16 */
export const Task16 = () => {
  const [text, setText] = useState("");
  return (
    <div>
      <h1>16. Lowercase</h1>
      <input onChange={(e) => setText(e.target.value)} />
      <p>{text.toLowerCase()}</p>
    </div>
  );
};

/* 17 */
export const Task17 = () => {
  const fruits = ["Apple", "Banana", "Mango"];

  return (
    <div>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
};

/* 18 */
export const Task18 = () => {
  const fruits = ["Apple", "Banana"];
  return (
    <div>
      <h1>18. Map list</h1>
      {fruits.map((f, i) => <p key={i}>{f}</p>)}
    </div>
  );
};

/* 19 */
export const Task19 = () => {
  const fruits = ["Apple", "Banana"];
  return (
    <div>
      <h1>19. Index with list</h1>
      {fruits.map((f, i) => <p key={i}>{i} - {f}</p>)}
    </div>
  );
};

/* 20 */
export const Task20 = () => {
  const [show, setShow] = useState(false);
  return (
    <div>
      <h1>20. Conditional message</h1>
      <button onClick={() => setShow(true)}>Show</button>
      {show && <p>Hello</p>}
    </div>
  );
};

/* 21 */
export const Task21 = () => {
  const [color, setColor] = useState("white");
  return (
    <div style={{ background: color }}>
      <h1>21. Background color</h1>
      <button onClick={() => setColor("lightblue")}>Change</button>
    </div>
  );
};

/* 22 */
export const Task22 = () => {
  const [dis, setDis] = useState(true);
  return (
    <div>
      <h1>22. Disable button</h1>
      <button disabled={dis}>Disabled</button>
    </div>
  );
};

/* 23 */
export const Task23 = () => {
  const [dis, setDis] = useState(true);
  return (
    <div>
      <h1>23. Enable button</h1>
      <button disabled={dis}>Disabled</button>
      <button onClick={() => setDis(false)}>Enable</button>
    </div>
  );
};


/* 24 */
import img2 from "./img2.png";
export const Task24 = () => (
  <div>
    <h1>24. Display image</h1>
    <img src={img2} alt="no img" />
  </div>
);

/* 25 */
import img3 from "./img3.png";

export const Task25 = () => {
  const [show, setShow] = useState(true);
  return (
    <div>
      <h1>25. Show / Hide image</h1>
      <button onClick={() => setShow(!show)}>Toggle</button>
      {show && <img src={img3} alt="no img" />}
    </div>
  );
};

/* 26 */

export const Task26 = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div>
      <h1>26. Simple Login Form</h1>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button>Login</button>
    </div>
  );
};


/* 27 */
export const Task27 = () => {
  const [username, setUsername] = useState("");
  const [showName, setShowName] = useState("");

  return (
    <div>
      <h1>27. Display username after submit</h1>

      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <button onClick={() => setShowName(username)}>
        Submit
      </button>

      <br /><br />

      {showName && <p>Username: {showName}</p>}
    </div>
  );
};


/* 28 */
export const Task28 = () => {
  return (
    <div>
      <h1>28. Render two components</h1>
      <First />
      <Second />
    </div>
  );
};

const First = () => <p>First Component</p>;
const Second = () => <p>Second Component</p>;


/* 29 */
export const Task29 = () => {
  return (
    <div>
      <h1>29. Pass a simple prop</h1>
      <Child message="Hello from Parent" />
    </div>
  );
};

const Child = (props) => {
  return <p>{props.message}</p>;
};


/* 30 */
export const Task30 = () => {
  return (
    <div>
      <h1>30. Display props value inside child component</h1>
      <Child1 name="Saranya" />
    </div>
  );
};

const Child1 = (props) => {
  return <p>{props.name}</p>;
};


/* 31 */
export const Task31 = () => (
  <h1 style={{ color: "red" }}>31. Inline style</h1>
);

/* 32 */

export const Task32 = () => {
  return (
    <div>
      <h1>32. Apply a CSS class to a component</h1>
      <p className="myText">This text uses a CSS class</p>
    </div>
  );
};

/* 33 */
export const Task33 = () => {
  const [n, setN] = useState(0);
  return (
    <div>
      <h1>33. Counter</h1>
      <button onClick={() => setN(n + 1)}>{n}</button>
    </div>
  );
};

/* 34 */

export const Task34 = () => {
  const [num, setNum] = useState(0);

  return (
    <div>
      <h1>34. Display Even or Odd</h1>

      <p>Number: {num}</p>
      <p>{num % 2 === 0 ? "Even" : "Odd"}</p>

      <button onClick={() => setNum(num + 1)}>Increase</button>
    </div>
  );
};


/* 35 */
export const Task35 = () => {
  const [text, setText] = useState("Hello");
  return (
    <div>
      <h1>35. Toggle text</h1>
      <button onClick={() => setText(text === "Hello" ? "Bye" : "Hello")}>
        Toggle
      </button>
      <p>{text}</p>
    </div>
  );
};

/* 36 */
export const Task36 = () => {
  const [check, setCheck] = useState(false);
  return (
    <div>
      <h1>36. Checkbox</h1>
      <input type="checkbox" onChange={() => setCheck(!check)} />
      <p>{check ? "Checked" : "Unchecked"}</p>
    </div>
  );
};

/* 37 */
export const Task37 = () => {
  const [check, setCheck] = useState(false);
  return (
    <div>
      <h1>37. Checkbox message</h1>
      <input type="checkbox" onChange={() => setCheck(!check)} />
      {check && <p>Hello</p>}
    </div>
  );
};

/* 38 */
export const Task38 = () => {
  const [val, setVal] = useState("");
  return (
    <div>
      <h1>38. Dropdown</h1>
      <select onChange={(e) => setVal(e.target.value)}>
        <option>A</option>
        <option>B</option>
      </select>
      <p>{val}</p>
    </div>
  );
};

/* 39 */
export const Task39 = () => {
  const [text, setText] = useState("Hello React");

  return (
    <div>
      <h1>39. Change heading text using button</h1>

      <h2>{text}</h2>

      <button onClick={() => setText("Text Changed!")}>
        Change Text
      </button>
    </div>
  );
};

/* 40 */

export const Task40 = () => {
  const [show, setShow] = useState(true);
  return (
    <div>
      <h1>40.Show different messages using ternary operator.</h1>
      <button onClick={() => setShow(!show)}>Click</button>
      <p> {show ? "Hello" : "Bye"}</p>

    </div>
  )

};

/* 41 */
export const Greeting = ({ name }) => {
  return (
    <div>
      <h1>41.Create a simple greeting component.</h1>
      <h2>Hello, {name}</h2>;
    </div>
  )
}


/* 42 */

export const Task42 = () => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <h1>42. Render Component Conditionally</h1>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"} Message
      </button>

      {/* Conditional rendering */}
      {show && <p>Hello! This message is conditionally rendered.</p>}
    </div>
  );
};

/* 43 */
export const Task43 = () => {
  return (
    <div>
      <h1>43. Display Multiple Buttons</h1>
      <button>Save</button>
      <button>Edit</button>
      <button>Delete</button>
    </div>
  );
};

/* 44 */
export const Task44 = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>44. Click event</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <p>{count}</p>
    </div>
  );
};

/* 45 */
export const Task45 = () => {
  const [click, setClick] = useState(0);
  return (
    <div>
      <h1>45.Display total number of clicks.</h1>
      <button onClick={() => setClick(click + 1)}>Click</button>
      <p>Total Number of Clicks : {click}</p>
    </div>
  )
};

/* 46 */
export const Task46 = () => {
  return (
    <div>
      <h1>46.Create a simple footer component.</h1>
      <footer style={{ padding: "10px", background: "#f0f0f0" }}>
        <p>© 2026 Saranya Devadoss. All rights reserved.</p>
      </footer>
    </div>
  );
};

/* 47 */
export const Task47 = () => {
return(
  <div>
    <h1>47.Create a header component.</h1>
    <header>
      <h2>This is header component</h2>
    </header>
  </div>
)
}

/* 48 */
// Reusable component
const Greeting1 = ({ name }) => <h2>Hello, {name}!</h2>;

// Main task component
export const Task48 = () => {
  return (
    <div>
      <h1>48. Reuse a component multiple times</h1>
      <Greeting1 name="Saranya" />
      <Greeting1 name="John" />
      <Greeting1 name="Alice" />
    </div>
  );
};


/* 49 */
import React from "react";

export const Task49 = () => {
  return (
    <div>
      <h1>49. Simple Card Layout</h1>
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px",
          width: "200px",
          boxShadow: "2px 2px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
          margin: "10px auto"
        }}
      >
        <h2>Card Title</h2>
        <p>This is a simple card layout.</p>
        <button>Click Me</button>
      </div>
    </div>
  );
};

/* 50 */
export const Task50 = () => {
  const [val, setVal] = useState("");
  return (
    <div>
      <h1>50. Input + Button + Output</h1>
      <input onChange={(e) => setVal(e.target.value)} />
      <button>Show</button>
      <p>{val}</p>
    </div>
  );
};
