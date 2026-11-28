import Papa from "papaparse";

export function parseNumbers(csv: string, delimiter?: string): number[] {
  if (typeof csv !== "string" || !csv.trim()) throw new Error("Prázdný vstup");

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