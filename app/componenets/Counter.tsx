"use client";

import React from "react";
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>You have clicked this many times: {count}</p>
      <button onClick={() => setCount(count * 2)}>button</button>
    </div>
  );
}
