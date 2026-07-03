import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";


export default function Navbar() {
    const navigate = useNavigate();

    const handleDownloadClick = () => {
    if (window.location.pathname === "/") {
        document.getElementById("download")?.scrollIntoView({
        behavior: "smooth",
        });
    } else {
        navigate("/?scroll=download");
    }
    };

    return (
        <header className="sticky top-0 z-50 bg-[#0B0B0B]/95 backdrop-blur border-b border-zinc-800">
            <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <div className="flex items-center gap-6">
                    <Link to="/" className="flex items-center">
                        <img
                        src="/images/logo.png"
                        alt="SCI Plus R Lasallel Chateaugauy Logo"
                        className="h-12 w-auto"
                        />
                    </Link>

                    <div className="hidden lg:flex items-center gap-2 text-slate-300 font-medium">
                        <Phone className="w-4 h-4 text-emerald-400" />
                        <span>(438) 230-9661</span>
                    </div>
                </div>

                <div className="hidden md:flex gap-8 font-medium text-white">
                <Link to="/" className="hover:text-emerald-400 transition">Home</Link>
                <Link to="/about" className="hover:text-emerald-400 transition">About</Link>
                <Link to="/features" className="hover:text-emerald-400 transition">Features</Link>
                <Link to="/how-it-works" className="hover:text-emerald-400 transition">How It Works</Link>
                <Link to="/contact" className="hover:text-emerald-400 transition">Contact</Link>
                </div>

                <button
                    onClick={handleDownloadClick}
                    className="bg-emerald-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-emerald-500 transition"
                    >
                    Download App
                </button>

            </nav>
        </header>
    );
}