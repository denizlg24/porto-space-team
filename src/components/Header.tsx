import { useEffect, useState } from "react";
import logo from "/logo-black.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [hamburgerDisplaying, setHamburguerDisplaying] = useState(false);
  const size = useWindowSize();
  const navigate = useNavigate();
  const [top, setTop] = useState(true);

  useEffect(() => {
    const scrollHandler = () => {
      window.scrollY > 10 ? setTop(false) : setTop(true);
    };
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, [top]);

  const clickLogoHandler = () => {
    if (location.pathname != "/") {
      navigate("/");
    }
    window.scrollTo(0, 0);
  };

  return (
    <header
      className={`fixed top-0 w-full bg-black shadow-lg p-4 flex items-center justify-center z-50`}
    >
      <div className="max-w-[1440px] w-full flex items-center justify-center">
        <div className="w-full flex items-center justify-between">
          <button onClick={clickLogoHandler} className="max-w-[2.5rem]">
            <img src={logo} alt="" />
          </button>
          {size.width >= 1024 && (
            <div className="flex gap-4 items-center border-b-[1px] border-white pl-52 py-2">
              <a
                onClick={() => {
                  if (location.pathname != "/") navigate("/");
                }}
                href="#about"
                className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white font-sofia font-semibold text-xl"
              >
                About Us
              </a>

              <a
                onClick={() => {
                  if (location.pathname != "/") navigate("/");
                }}
                href="#departments"
                className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl"
              >
                Departments
              </a>
              <a
                onClick={() => {
                  if (location.pathname != "/") navigate("/");
                }}
                href="#partners"
                className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl"
              >
                Sponsors
              </a>
              <a
                onClick={() => {
                  if (location.pathname != "/") navigate("/");
                }}
                href="#invictus"
                className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl"
              >
                Invictus
              </a>
              <a
                onClick={() => {
                  if (location.pathname != "/") navigate("/");
                }}
                href="#euroc"
                className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl"
              >
                EuRoC
              </a>
              <a
                href="/newsletter"
                className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl"
              >
                Newsletter
              </a>
              {/*<a
                onClick={() => {
                  if (location.pathname != "/") navigate("/");
                }}
                href="/members"
                className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl"
              >
                Members
              </a>*/}
              {/*<h1 className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl">
                Contacts
              </h1>*/}
            </div>
          )}
          {size.width < 1024 && (
            <div className="text-white z-50 h-full w-full max-w-[2.5rem] p-2 relative">
              <button
                className="text-white max-w-[2.5rem] w-full h-full"
                onClick={() => {
                  setHamburguerDisplaying((prev) => !prev);
                }}
              >
                <GiHamburgerMenu className="text-white max-w-[2.5rem] w-full h-full" />
              </button>
              {hamburgerDisplaying && (
                <div className="absolute right-2 p-4 bg-black border-[1px] border-white flex flex-col gap-2">
                  <a
                    onClick={() => {
                      if (location.pathname != "/") navigate("/");
                      setHamburguerDisplaying(false);
                    }}
                    href="#about"
                    className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white font-sofia font-semibold text-xl"
                  >
                    About Us
                  </a>

                  <a
                    onClick={() => {
                      if (location.pathname != "/") navigate("/");
                      setHamburguerDisplaying(false);
                    }}
                    href="#departments"
                    className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl"
                  >
                    Departments
                  </a>
                  <a
                    onClick={() => {
                      if (location.pathname != "/") navigate("/");
                      setHamburguerDisplaying(false);
                    }}
                    href="#partners"
                    className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl"
                  >
                    Sponsors
                  </a>
                  <a
                    onClick={() => {
                      if (location.pathname != "/") navigate("/");
                      setHamburguerDisplaying(false);
                    }}
                    href="#invictus"
                    className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl"
                  >
                    Invictus
                  </a>
                  <a
                    onClick={() => {
                      if (location.pathname != "/") navigate("/");
                      setHamburguerDisplaying(false);
                    }}
                    href="#euroc"
                    className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl"
                  >
                    EuRoC
                  </a>
                  <a
                    href="/newsletter"
                    className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl"
                  >
                    Newsletter
                  </a>
                  {/*<a
                    onClick={() => {
                      setHamburguerDisplaying(false);
                    }}
                    href="/members"
                    className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl"
                  >
                    Members
                  </a>*/}
                  {/*<h1 className="text-gray-200 transition-colors hover:cursor-pointer hover:text-white  font-sofia font-semibold text-xl">
                    Contacts
                  </h1>*/}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

function useWindowSize() {
  // Initialize state with undefined width/height so server and client renders match
  // Learn more here: https://joshwcomeau.com/react/the-perils-of-rehydration/
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });
  useEffect(() => {
    // Handler to call on window resize
    function handleResize() {
      // Set window width/height to state
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
    // Add event listener
    window.addEventListener("resize", handleResize);
    // Call handler right away so state gets updated with initial window size
    handleResize();
    // Remove event listener on cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []); // Empty array ensures that effect is only run on mount
  return windowSize;
}

export default Header;
