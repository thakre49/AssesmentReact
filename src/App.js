import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  function longestSubstringWithKDistincts(s, k) {
    if (!s || k === 0) return 0;

    let charMap = new Map();
    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {
      let rightChar = s[right];
      charMap.set(rightChar, (charMap.get(rightChar) || 0) + 1);

      while (charMap.size > k) {
        let leftChar = s[left];
        charMap.set(leftChar, charMap.get(leftChar) - 1);
        if (charMap.get(leftChar) === 0) {
          charMap.delete(leftChar);
        }
        left++;
      }
      maxLength = Math.max(maxLength, right - left + 1);
    }
    return maxLength;

  }

  const [selectedProblem, setSelectedProblem] = useState('longest-substring')
  const [stringInput, setStringInput] = useState('')
  const [kInput, setkInput] = useState('')
  const [output, setOutput] = useState('')

  const examples = [{
    string: 'eceba', k: 2, expected: 3
  }, {
    string: 'abcadcacacaca', k: 3, expected: 11
  }, {
    string: 'aa', k: 1, expected: 2
  }]

  const handleExampleClick = (exampleIndex) => {
    const example = examples[exampleIndex];
    setStringInput(example.string);
    setkInput(example.k);
    setOutput('');
  }

  const handleExecute = () => {
    const k = parseInt(kInput);
    if (stringInput && !isNaN(k) && k >= 0) {
      const result = longestSubstringWithKDistincts(stringInput, k);
      setOutput(result);
    }
    else {
      setOutput('Invalid input');
    }
  }


  return (
    <div className="App">
      <div>
        <div>
          <label>
            Select Problem
          </label>
          <select onChange={(e) => setSelectedProblem(e.target.value)}>
            <option>
              1.Longest Substring with K Distincts Characters
            </option>
          </select>
        </div>

        <div>
          <h2>
            Longest Substring with K Distinct Characters
          </h2>
          <p>Find the length of the longest substring that contains atmost k distinct characters</p>

          <div>
            <label>
              Examples:
            </label>
            <div>
              <button onClick={() => handleExampleClick(0)}>
                Example 1
              </button>
              <button onClick={() => handleExampleClick(1)}>
                Example 2
              </button>
              <button onClick={() => handleExampleClick(2)}>
                Example 3
              </button>
            </div>
          </div>
        </div>

        <div>
          <div>
            <label>
              String (s)
            </label>
            <input value={stringInput} onChange={(e) => setStringInput(e.target.value)}></input>
          </div>

          <div>
            <label>
              K (distinct characters)
            </label>
            <input value={kInput} onChange={(e) => setkInput(e.target.value)}></input>
          </div>

        </div>

        <button onClick={handleExecute}>
          <span>Execute</span>
        </button>

        <div>
          <div>Output:</div>
          <div>{output || '0'}</div>
        </div>
      </div>
    </div>
  );
}

export default App;
