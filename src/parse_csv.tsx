import Papa from "papaparse";

//upraveno z https://typescript.tv/hands-on/parsing-csv-files-in-typescript-with-papa-parse/
export function parseNumbers(csv: string, delimiter?: string): number[] {
  const result = Papa.parse<unknown[]>(csv, {
    delimiter: delimiter ?? "", 
    skipEmptyLines: true,
    dynamicTyping: true, 
  });

  const nums = result.data
    .flat()
    .filter((v): v is number => typeof v === "number" && Number.isFinite(v));

  if (nums.length === 0) {
    return new Array
  }
  return nums;
}