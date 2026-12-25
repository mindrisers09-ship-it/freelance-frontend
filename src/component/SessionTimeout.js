
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const INACTIVITY_LIMIT = 10 * 60 * 1000; // 10 minutes

export default function SessionTimeout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let timeout;

    const logout = () => {
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");

      // Remove any old persistent authentication data
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.dispatchEvent(new Event("authChanged"));

      navigate("/login", {
        replace: true,
        state: {
          message: "You have been logged out due to 10 minutes of inactivity."
        }
      });
    };

    const resetTimer = () => {
      if (!sessionStorage.getItem("token")) return;

      clearTimeout(timeout);
      timeout = setTimeout(logout, INACTIVITY_LIMIT);
    };

    const events = [
      "mousedown",
      "mousemove",
      "keydown",
      "scroll",
      "touchstart",
      "click"
    ];

    if (sessionStorage.getItem("token")) {
      resetTimer();
    }

    events.forEach((event) => {
      window.addEventListener(event, resetTimer);
    });

    return () => {
      clearTimeout(timeout);

      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [navigate, location.pathname]);

  return children;
}
