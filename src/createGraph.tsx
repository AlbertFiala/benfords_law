import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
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
      benford: benford[index],
      data: data[index],
    });
  }

  return (
    <section>
      <LineChart width={500} height={300} data={dataForGraph}>
        <XAxis dataKey="den" />
        <YAxis />
        <Line dataKey="data" stroke="blue" />
        <Line dataKey="benford" stroke="red" />
      </LineChart>
    </section>
  );
}