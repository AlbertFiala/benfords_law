import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface LineGraphProps {
  values: number[];
  height?: number;
}

export function LineGraph({ values, height = 300 }: LineGraphProps) {
  if (!Array.isArray(values) || values.length === 0) {
    return <p>Žádná data k vykreslení</p>;
  }

  const data = values
    .map((value, i) => ({ x: i + 1, value }))
    .filter((d) => typeof d.value === "number" && Number.isFinite(d.value));

  if (data.length === 0) {
    return <p>Pole neobsahuje žádná platná čísla</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="x" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="value" dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}