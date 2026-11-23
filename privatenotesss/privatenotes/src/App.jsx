import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      {/* Main content */}
      <main className="flex flex-1 flex-col">
        {/* Navbar */}
        <Navbar
          activePage={activePage}
          onSearch={setSearchQuery}
        />

        {/* Page content */}
        <div className="flex-1 p-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Welcome to your Private Notes workspace.
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Your notes will appear here.
            </p>

            {/* Temporary search test */}
            {searchQuery && (
              <p className="mt-4 text-sm text-blue-600">
                Searching for: {searchQuery}
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;