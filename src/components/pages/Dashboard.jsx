import StatCard from '../StatCard.jsx';
import MoodTracker from '../MoodTracker.jsx';
import Food from '../Food.jsx';

function Dashboard({ athleteName }) {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-teal-400 mb-2">
        Welcome back, {athleteName} 💪🏾
      </h1>
      <p className="text-slate-400 mb-6 text-sm">
        Here is your health overview for today.
      </p>

      <h2 className="text-lg font-semibold text-white mb-3 border-b border-slate-700 pb-2">
        Today's Stats
      </h2>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard label="Recovery Score" value="98" color="text-teal-400" />
        <StatCard label="Sleep" value="7.5" unit="hrs" color="text-blue-400" />
        <StatCard label="Mood" value="82" unit="%" color="text-indigo-400" />
      </div>

      <h2 className="text-lg font-semibold text-white mb-3 border-b border-slate-700 pb-2">
        Mental Check-In
      </h2>
      <div className="mb-6">
        <MoodTracker athleteName={athleteName} />
      </div>

      <h2 className="text-lg font-semibold text-white mb-3 border-b border-slate-700 pb-2">
        Nutrition Log
      </h2>
      <Food />

    </div>
  );
}

export default Dashboard;