import { useState } from 'react';
import './App.css'
import { parseNumbers } from './parse_csv';
import { LineGraph } from "./createGraph";
const VALID_CHARS = /^[\d\s.,;|+\-"]*$/;


function App() {

  const [csvInput, setCsvInput] = useState("");
  const [csvpParsed, setCsvParsed] = useState("");
  const [errorMessage, setErrorMessage] =  useState("");

  function processData(){
    csvInput.trim()
    if (csvInput == "") {
      setErrorMessage("Zadejte vstup")
    } else if (!VALID_CHARS.test(csvInput)) {
      setErrorMessage("Zadejte pouze cisla")
    } else {
      setErrorMessage("")
      const csv = parseNumbers(csvInput)
      csv.forEach(element => {
        console.log(element)
      });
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
        placeholder='Insert csv Data'
        cols={80}
        rows={10}
        value={csvInput}
        onChange={(event) => setCsvInput(event.target.value)}
      />
      <p>{errorMessage}</p>
      {<LineGraph values={csvpParsed} height={400} />}
      </section>
    </>
  )
}

export default App
