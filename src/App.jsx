import { useState, useCallback ,useEffect,useRef } from 'react';

function App() {
  const [length, setlength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharrAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordref=useRef(null)
   const copyPassword =useCallback(()=>{
    passwordref.current?.select()
    window.navigator.clipboard.writeText(password)},[password])

  const passwordGen = useCallback(() => {
    let pass = "";
    let string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) {
      string += "1234567890";
    }
    if (charAllowed) {
      string += "!@#$%^&*_";
    }
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * string.length);
      pass += string.charAt(char);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);
  useEffect(()=>{passwordGen()},[length, numberAllowed, charAllowed, passwordGen])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-700'>
        <h1 className='text-white text-center mb-2'>Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className='outline-none rounded-md w-full py-1 px-3'
            placeholder='password'
            readOnly
            ref={passwordref}
          />
          <button onClick={copyPassword} className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 rounded-l'>Copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e) => setlength(e.target.value)}
            />
            <label>length: {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id='numberInput'
              onChange={() =>
                setNumberAllowed((prev) => !prev)
              }
            />
            <label htmlFor="numberInput">number</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id='charInput'
              onChange={() =>
                setCharrAllowed((prev) => !prev)
              }
            />
            <label htmlFor="charInput">char</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
