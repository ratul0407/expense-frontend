import { Link, Outlet } from "react-router";

const App = () => {
  return (
    <div className="container mx-auto px-3 py-8">
      <h1 className="font-bold text-3xl">
        <Link to="/">Expense Tracker</Link>
      </h1>
      <Outlet />
    </div>
  );
};

export default App;
