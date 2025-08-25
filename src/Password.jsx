import React, { useEffect, useRef, useState } from 'react';

function Password() {
  const [length, setLength] = useState(8);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [includeSpecialChar, setIncludeSpecialChar] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null)

  //password logic
  const passwordLogic = () => {
    let pass = ""
    let characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let numbers = "0123456789"
    let specialChar = "`~!@#$%^&*()_+{}[]\|;:<>,./?"

    if(includeNumbers) {
      characters += numbers
    }

    if(includeSpecialChar) {
      characters += specialChar
    }

    for(let i=0; i<length; i++) {
      let num = Math.floor(Math.random() * characters.length)
      pass += characters[num];
      //pass += characters.charAt(num) //We can also use this
    }

    setPassword(pass)

    console.log(pass);
  }

  useEffect(() => {
    passwordLogic()
  }, [length, includeNumbers, includeSpecialChar])

  //passwordLogic()

  const handleCopy = async () => {
    try {
      passwordRef.current?.select()
      const text = await navigator.clipboard.writeText(password) // this is a promise
      //passwordRef.current?.setSelectionRange(0, 4)//We can also give text range to be selected
      alert("Copy to clipboard ✅")
    } catch {
      alert("Failed to copy ❌")
    }
    
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-gray-900 rounded-xl shadow-lg flex flex-col gap-6 text-white">
      
      <h1 className="text-2xl font-bold text-center">Password Generator</h1>

      {/* Password Input + Copy Button */}
      <div className="flex items-center gap-3">
        <input
          type="text"
          readOnly
          ref={passwordRef}
          className="flex-1 p-3 rounded-lg text-gray-800 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={password}
        />
        <button className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-600 active:scale-95 transition"
        onClick={handleCopy}
        >
          Copy
        </button>
      </div>

      {/* Slider + Checkboxes */}
      <div className="flex flex-wrap items-center gap-6">
        
        {/* Slider */}
        <div className="flex items-center gap-3">
          <label htmlFor="passwordLength" className="font-medium">
            Length: {length}
          </label>
          <input
            type="range"
            id="passwordLength"
            min="8"
            max="32"
            value={length} //It links the slider’s position to React state (length). If you don't understand then remove this line and refresh the browser and do it again with adding this line. You will able to understand properly
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-48 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
        </div>

        {/* Numbers Checkbox */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="Numbers"
            checked={includeNumbers}
            onChange={() => setIncludeNumbers(!includeNumbers)}
            className="w-5 h-5 text-blue-500 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
          />
          <label htmlFor="Numbers" className="font-medium">
            Numbers
          </label>
        </div>

        {/* Special Characters Checkbox */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="SpecialCharacters"
            checked={includeSpecialChar}
            onChange={() => setIncludeSpecialChar(!includeSpecialChar)}
            className="w-5 h-5 text-blue-500 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
          />
          <label htmlFor="SpecialCharacters" className="font-medium">
            Special Characters
          </label>
        </div>
      </div>
    </div>
  );
}

export default Password;
