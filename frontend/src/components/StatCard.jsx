export default function StatCard({ title, value, color }) {
  return (
    <div className={`p-6 rounded-xl shadow text-white ${color}`}>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}
