import { RefObject, useEffect, useMemo, useRef, useState } from "react";
import euroc_logo from "../assets/euroc_v2-white.png";
import BulletPoint from "components/BulletPoint";

const Euroc = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);
  const [scroll, setScroll] = useState(0.9);
  const [initialScroll, setInitialScroll] = useState(-1);
  useEffect(() => {
    const scrollHandler = () => {
      if (
        !ref.current ||
        window.scrollY - initialScroll > ref.current.scrollHeight
      )
        return;
      setScroll(
        1 - (window.scrollY - initialScroll) / ref.current.scrollHeight
      );
    };
    if (isVisible) {
      if (initialScroll === -1) {
        setInitialScroll(window.scrollY);
      }
      window.addEventListener("scroll", scrollHandler);
      return () => window.removeEventListener("scroll", scrollHandler);
    }
    if (!isVisible) {
      setInitialScroll(-1);
    }
  }, [isVisible, scroll, initialScroll]);

  return (
    <div ref={ref} className="flex flex-col items-center w-full relative">
      <a
        className="absolute -top-[30rem]"
        id="euroc"
        style={{ display: "block", visibility: "hidden" }}
      />
      <h1 className="text-white bg-feup p-8 w-full text-center font-sofia font-bold md:text-5xl text-3xl mb-16">
        EuRoC
      </h1>
      <div className="w-[90%] min-h-[calc(100vh-10rem)] max-w-[1440px] flex flex-col items-center relative">
        <div className="flex lg:flex-row flex-col items-stretch w-full gap-4">
          <div className="flex-1 lg:flex hidden justify-center">
            <img
              src={euroc_logo}
              className="max-w-[16rem] self-start absolute transition-transform duration-[25ms] delay-[0ms]"
              style={{ transform: `translateY(${scroll * 175}%)` }}
            />
          </div>
          <div className="flex flex-col flex-[2.5] justify-evenly">
            <div className="flex flex-col">
              <h1 className="text-white w-full text-left font-sofia font-bold md:text-3xl text-xl mb-4">
                WHAT IS EUROC?
              </h1>
              <ul className="text-white ml-12 text-left font-sofia font-light md:text-2xl text-lg list-disc mb-4">
                <BulletPoint className="mb-2" text="" delay={1}>
                  EuRoC stands for The European Rocketry Challenge and it’s the
                  first Rocket Launch Competition for european university team.
                </BulletPoint>
                <BulletPoint className="mb-2" text="" delay={2}>
                  EuRoc was created by the{" "}
                  <span className="text-feup font-bold">
                    Portuguese Space Agency
                  </span>{" "}
                  in 2020
                </BulletPoint>
              </ul>
            </div>
            <div className="flex flex-col">
              <h1 className="text-white w-full text-left font-sofia font-bold md:text-3xl text-xl mb-4">
                THEIR GOALS
              </h1>
              <ul className="text-white ml-12 text-left font-sofia font-light md:text-2xl text-lg list-disc mb-4">
                <BulletPoint className="mb-2" text="" delay={3}>
                  Stimulate young people’s interest in STEM
                </BulletPoint>
                <BulletPoint className="mb-2" text="" delay={4}>
                  Contribute to the development of technological skills and the
                  promotion of a scientific and innovational culture among young
                  university students
                </BulletPoint>
                <BulletPoint className="mb-2" text="" delay={5}>
                  Attract and involve national and international partners in
                  supporting the expansion of the aerospace industry
                </BulletPoint>
                <BulletPoint className="mb-2" text="" delay={6}>
                  Demonstrate that Portugal is in a position to hold a unique
                  European-level event in the field of aerospace engineering
                  and, in particular, in the experimental launcher component.
                </BulletPoint>
              </ul>
            </div>
            <div className="flex flex-col">
              <h1 className="text-white w-full text-left font-sofia font-bold md:text-3xl text-xl mb-4">
                OUR GOAL
              </h1>
              <ul className="text-white ml-12 text-left font-sofia font-light md:text-2xl text-lg list-disc mb-4">
                <BulletPoint className="mb-2" text="" delay={7}>
                  We want to participate in 2024 edition with our project{" "}
                  <a href="#invictus" className="text-feup font-bold">
                    INVICTUS
                  </a>
                </BulletPoint>
              </ul>
            </div>
          </div>
          <div className="flex-1 lg:hidden flex justify-center">
            <img src={euroc_logo} className="max-w-[14rem] self-center" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Euroc;

const useOnScreen = (ref: RefObject<HTMLElement>) => {
  const [isIntersecting, setIntersecting] = useState(false);

  const observer = useMemo(
    () =>
      new IntersectionObserver(([entry]) =>
        setIntersecting(entry.isIntersecting)
      ),
    []
  );

  useEffect(() => {
    if (!ref.current) return;
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, observer]);

  return isIntersecting;
};
