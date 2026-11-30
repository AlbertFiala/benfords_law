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
  const [calculatedData, setcalculatedData] = useState<number[]>([]);
  const [errorMessage, setErrorMessage] =  useState("");

  function processData(){
    csvInput.trim()
    if (csvInput == "") {
      setErrorMessage("Zadejte vstup")
    } else if (!VALID_CHARS.test(csvInput)) {
      setErrorMessage("Zadejte pouze cisla")
    } else {
      setErrorMessage("")
      var CsvParsed = parseNumbers(csvInput)
      setcalculatedData(serializeData(CsvParsed))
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
