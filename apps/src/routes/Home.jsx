import Header from "../components/Header.jsx";
import BottomNav from "../components/BottomNav.jsx";
import ActivityCard from "../components/ActivityCard.jsx";
import activities from "../mock/activities.js";

export default function Home() {
  return (
    <div className="home-wrap">
      <Header notifications={1} />
      <main id="main" className="home-main">
        {activities.map((a) => (
          <ActivityCard key={a.id} activity={a} />
        ))}

        <div className="scroll-indicator" aria-hidden="true">
          <svg width="28" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
