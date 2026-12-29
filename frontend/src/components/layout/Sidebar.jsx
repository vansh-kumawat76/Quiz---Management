
import { NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
const links = [
    { to: "/", label: "Dashboard", icon: "📊", end: true },
    { to: "/quizzes", label: "Manage Quizzes", icon: "📚" },
    { to: "/create-question", label: "Create Question", icon: "➕" },
    { to: "/questions", label: "Manage Questions", icon: "📝" },
    { to: "/reports", label: "Performance Reports", icon: "📈" },
];

function Sidebar() {
    const navigate = useNavigate();

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
            isActive
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30"
                : "text-slate-400 hover:translate-x-1 hover:bg-slate-800 hover:text-white"
        }`;

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
    };

    return (
        <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-slate-900 p-5">

            <div className="mb-8 flex items-center gap-3 border-b border-slate-800 pb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-xl font-bold text-white">
                    Q
                </div>

                <div>
                    <h2 className="text-lg font-bold text-white">
                        Quiz Admin
                    </h2>
                    <p className="text-xs text-slate-500">
                        Control Panel
                    </p>
                </div>
            </div>

            <nav className="min-h-0 flex-1 space-y-2 overflow-y-auto overflow-x-hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        end={link.end}
                        className={linkClass}
                    >
                        <span className="text-lg">{link.icon}</span>
                        {link.label}
                    </NavLink>
                ))}
            </nav>

            <div className="mt-5 border-t border-slate-800 pt-5">
                <button
    onClick={handleLogout}
    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
>
    <LogOut size={20} strokeWidth={2} />
    Logout
</button>
            </div>
        </aside>
    );
}

export default Sidebar;
