type AartiCardProps = {
  title: string;
  time: string;
};

export default function AartiCard({ title, time }: AartiCardProps) {
  return (
    <div className="rounded-3xl bg-orange-50 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <h3 className="text-xl font-bold text-orange-700">{title}</h3>
      <p className="mt-3 text-gray-700">{time}</p>
    </div>
  );
}