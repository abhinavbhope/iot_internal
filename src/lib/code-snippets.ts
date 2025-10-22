export interface CodeSnippet {
  week: number;
  title: string;
  code: string;
}

export const codeSnippets: CodeSnippet[] = [
  {
    week: 2,
    title: "React Functional Component",
    code: `
import React from 'react';

const Welcome = ({ name }) => {
  return <h1>Hello, {name}</h1>;
};

export default Welcome;
    `.trim(),
  },
  {
    week: 3,
    title: "React useState Hook",
    code: `
import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
};

export default Counter;
    `.trim(),
  },
  {
    week: 4,
    title: "React useEffect Hook",
    code: `
import React, { useState, useEffect } from 'react';

const Timer = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(seconds => seconds + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return <div>Timer: {seconds}s</div>;
};

export default Timer;
    `.trim(),
  },
  {
    week: 5,
    title: "Async/Await in JavaScript",
    code: `
async function fetchUserData() {
  try {
    const response = await fetch('https://api.example.com/user');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Fetch error:', error);
  }
}

fetchUserData();
    `.trim(),
  },
  {
    week: 6,
    title: "CSS Grid Layout",
    code: `
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  grid-auto-rows: minmax(100px, auto);
}

.item1 {
  grid-column: 1 / 3;
  grid-row: 1;
}

.item2 {
  grid-column: 2 / 4;
  grid-row: 1 / 3;
}
    `.trim(),
  },
  {
    week: 7,
    title: "TypeScript Interface",
    code: `
interface User {
  name: string;
  id: number;
  email?: string; // Optional property
}

const user: User = {
  name: "John Doe",
  id: 1,
};

function displayUser(user: User) {
  console.log(\`User: \${user.name} (ID: \${user.id})\`);
}

displayUser(user);
    `.trim(),
  },
  {
    week: 8,
    title: "Array.map() Method",
    code: `
const numbers = [1, 4, 9, 16];

// Pass a function to map
const map1 = numbers.map(x => x * 2);

console.log(map1);
// Expected output: Array [2, 8, 18, 32]
    `.trim(),
  },
  {
    week: 9,
    title: "Array.filter() Method",
    code: `
const words = ['spray', 'limit', 'elite', 'exuberant', 'destruction', 'present'];

const result = words.filter(word => word.length > 6);

console.log(result);
// Expected output: Array ["exuberant", "destruction", "present"]
    `.trim(),
  },
  {
    week: 10,
    title: "Array.reduce() Method",
    code: `
const array1 = [1, 2, 3, 4];

// 0 + 1 + 2 + 3 + 4
const initialValue = 0;
const sumWithInitial = array1.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  initialValue
);

console.log(sumWithInitial);
// Expected output: 10
    `.trim(),
  },
  {
    week: 11,
    title: "Next.js API Route",
    code: `
// pages/api/hello.ts
import type { NextApiRequest, NextApiResponse } from 'next';

type Data = {
  name: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  res.status(200).json({ name: 'John Doe' })
}
    `.trim(),
  },
  {
    week: 12,
    title: "Tailwind CSS Utility Classes",
    code: `
<div class="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md flex items-center space-x-4">
  <div class="flex-shrink-0">
    <img class="h-12 w-12" src="/img/logo.svg" alt="ChitChat Logo">
  </div>
  <div>
    <div class="text-xl font-medium text-black">ChitChat</div>
    <p class="text-gray-500">You have a new message!</p>
  </div>
</div>
    `.trim(),
  },
  {
    week: 13,
    title: "Destructuring Assignment",
    code: `
const person = {
  firstName: 'John',
  lastName: 'Doe',
  age: 30
};

const { firstName, age } = person;

console.log(firstName); // John
console.log(age); // 30

const colors = ['red', 'green', 'blue'];
const [firstColor, , thirdColor] = colors;
console.log(firstColor); // red
console.log(thirdColor); // blue
    `.trim(),
  },
  {
    week: 14,
    title: "JavaScript Promises",
    code: `
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolved!");
  }, 300);
});

myPromise.then((message) => {
  console.log(message);
}).catch((error) => {
  console.error(error);
});
    `.trim(),
  },
  {
    week: 15,
    title: "ES6 Classes",
    code: `
class Polygon {
  constructor(height, width) {
    this.name = 'Polygon';
    this.height = height;
    this.width = width;
  }
}

class Square extends Polygon {
  constructor(length) {
    super(length, length);
    this.name = 'Square';
  }
}

const mySquare = new Square(10);
console.log(mySquare.name); // 'Square'
    `.trim(),
  },
  {
    week: 16,
    title: "Flexbox in CSS",
    code: `
.flex-container {
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: dodgerblue;
}

.flex-container > div {
  background-color: #f1f1f1;
  margin: 10px;
  padding: 20px;
  font-size: 30px;
}
    `.trim(),
  },
];
