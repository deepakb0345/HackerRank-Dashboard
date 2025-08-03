import Navbar from '../components/Navbar';
import SubNavbar from '../components/SubNavbar';
import OptionCard from '../components/OptionCard';
import { PlusCircle, BarChart2 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <SubNavbar />
      <div className="flex justify-center items-center h-[80vh]">
        <div className="flex space-x-10">
          <OptionCard
            icon={PlusCircle}
            label="Upload CSV"
            route="/upload"
          />
          <OptionCard
            icon={BarChart2}
            label="View Reports"
            route="/reports"
          />
        </div>
      </div>
    </div>
  );
}
