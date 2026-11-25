
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import LoginModal from "./LoginModal";
import { api } from "../lib/api";

function Navbar() {
  const [showLogin, setShowLogin] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [loggingOut, setLoggingOut] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    api.getCurrentAdmin()
      .then((result) => {
        if (active) {
          setAdmin(result.admin);
        }
      })
      .catch(() => {
        if (active) {
          setAdmin(null);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLoginSuccess = (adminData) => {
    setAdmin(adminData);
    setShowLogin(false);
    navigate("/admin");
  };

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      await api.logout();
      setAdmin(null);
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-300
    ${isActive ? "text-[#999]" : "text-white hover:text-[#999]"}`;

  return (
    <>
      <header>
        <nav className="bg-[#355120] py-4">
          <div className="w-[90%] max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between">

            <div className="mb-4 md:mb-0">
              <Link to="/" className="text-white text-2xl font-bold no-underline">
                Ichiraku
              </Link>
            </div>

            <ul className="list-none flex flex-wrap justify-center gap-6">
              <li>
                <NavLink to="/" className={navLinkClass}>
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="/about" className={navLinkClass}>
                  About
                </NavLink>
              </li>

              <li>
                <NavLink to="/menu" className={navLinkClass}>
                  Menu
                </NavLink>
              </li>

              <li>
                <NavLink to="/contact" className={navLinkClass}>
                  Contact
                </NavLink>
              </li>

              {!admin ? (
                <li>
                  <button
                    type="button"
                    onClick={() => setShowLogin(true)}
                    className="bg-yellow-400 hover:bg-yellow-300 text-red-900 font-bold px-5 py-1 rounded-md transition-colors"
                  >
                    Login
                  </button>
                </li>
              ) : (
                <>
                  <li>
                    <NavLink to="/admin" className={navLinkClass}>
                      Admin
                    </NavLink>
                  </li>

                  <li>
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={loggingOut}
                      className="bg-white hover:bg-gray-200 text-lime-900 font-bold px-4 py-2 rounded-md"
                    >
                      {loggingOut ? "Logging out..." : "Logout"}
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </nav>
      </header>

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
}

export default Navbar;
