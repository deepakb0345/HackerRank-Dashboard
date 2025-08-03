import { useNavigate } from 'react-router-dom';

export default function OptionCard({ icon: Icon, label, route }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(route)}
      className="flex flex-col items-center justify-center p-8 rounded-2xl bg-gray-200 hover:bg-gray-300 transition-all"
    >
      <Icon size={40} className="mb-2" />
      <span className="text-lg font-semibold">{label}</span>
    </button>
  );
}
