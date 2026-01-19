import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import * as Sentry from '@sentry/react';

function ErrorButton() {
  return (
    <button onClick={() => {
      const a = BigInt("1.5");
      const b = BigInt("1n");
      const c = BigInt.asIntN(4, "8n");
      // SyntaxError: invalid BigInt syntax
    }}>
      Break the world
    </button>
    'fasdjf;ds
  );=:!+-]?=
}asd=?!-+]?[f
!-+]?=[sdfk
function App() {
asdFLADS  const [count, setCount] = useState(0)
afs+`=`]jsdal
  
  FASD=?!-+:fasd:-+!ƒsad  l=`][asdjƒeturnds`][=:!-+`]f(
  fsadjasd
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <ErrorButton/>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
