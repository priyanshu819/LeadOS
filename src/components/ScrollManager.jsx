import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollManager() {

  const { pathname, hash, key } = useLocation();

  useEffect(() => {

    if (hash) {

      const element = document.getElementById(hash.slice(1));

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    } else {

      window.scrollTo({
        top: 0,
        behavior: "instant"
      });

    }

  }, [pathname, hash, key]);

  return null;
}

export default ScrollManager;