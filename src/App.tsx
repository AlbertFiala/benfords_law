import { useState } from 'react';
import './App.css'
import { parseNumbers } from './parse_csv';
import { drawGraph } from "./createGraph";
import { serializeData } from "./serializeData";
const VALID_CHARS = /^[\d\s.,;|+\-"]*$/;

const BENFORD_DATA:  number[]  = [
  0.30103, 
  0.17609, 
  0.12494, 
  0.09691, 
  0.07918, 
  0.06695, 
  0.05799, 
  0.05115, 
  0.04576, 
];

function App() {

  const [csvInput, setCsvInput] = useState("");
  const [calculatedData, setCalculatedData] = useState<number[]>([]);
  const [errorMessage, setErrorMessage] =  useState("");

  function processData() {
    const input = csvInput.trim();

    if (input === "") {
      setErrorMessage("Zadejte vstup");
      setCalculatedData([]);
      return;
    }
    if (!VALID_CHARS.test(input)) {
      setErrorMessage("Zadejte pouze cisla");
      setCalculatedData([]);
      return;
    }

    try {
      const parsed = parseNumbers(input);
      setCalculatedData(serializeData(parsed));
      setErrorMessage("");
    } catch (e) {
      setErrorMessage((e as Error).message);
    }
  }
  return (
    <>
      <section id="center">
        <section>
          <h1>Input Data</h1>
          <button onClick={processData}>Submit</button>
        </section>
      <textarea
        name='inputArea'
        placeholder='Insert csv Data'
        cols={80}
        rows={10}
        value={csvInput}
        onChange={(event) => setCsvInput(event.target.value)}
      />
      <p>{errorMessage}</p>
      {drawGraph(calculatedData, BENFORD_DATA)}
      </section>
    </>
  )
}

export default App
