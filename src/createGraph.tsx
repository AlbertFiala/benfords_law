import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

export function drawGraph(data: number[], benford: number[]) {
  interface GraphPoint {
    number: number;
    benford: number;
    data: number;
  }

  const dataForGraph: GraphPoint[] = []

  for (let index = 0; index < 9; index++) {
    dataForGraph.push({
      number: index+1,
      benford: benford[index] * 100,
      data: data[index] * 100,
    });
  }

  return (
    <section>
      <LineChart width={500} height={300} data={dataForGraph}>
        <XAxis dataKey="number" />
        <YAxis />
        <Legend/>
        <Line dataKey="data" name="Zadané data" stroke="blue" />
        <Line dataKey="benford" name="Benfordův zákon" stroke="red" />
      </LineChart>
    </section>
  );
}