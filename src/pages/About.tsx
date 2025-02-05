import teamPhoto from "../assets/team_photo.jpg";

const About = () => {
  /* const numbersDivRef = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(numbersDivRef);
  const [startNumbers, setStartNumbers] = useState(false);
  const [members, setMembers] = useState(0);
  const [departments, setDepartments] = useState(0);

  const navigate = useNavigate();

 useEffect(() => {
    if (isVisible) {
      if (!startNumbers) {
        setStartNumbers(true);
      }
    } else {
      if (startNumbers) {
        setStartNumbers(false);
        setMembers(0);
        setDepartments(0);
      }
    }
  }, [isVisible, startNumbers]);

  useEffect(() => {
    if (startNumbers) {
      const timer = setInterval(() => {
        if (members === 80) {
          clearInterval(timer);
          return;
        }
        setMembers((prev) => prev + 1);
      }, 20);
      return () => {
        clearInterval(timer);
      };
    }
  }, [isVisible, startNumbers, members]);

  useEffect(() => {
    const timer2 = setInterval(() => {
      if (departments === 11) {
        clearInterval(timer2);
        return;
      }
      setDepartments((prev) => prev + 1);
    }, 200);
    return () => {
      clearInterval(timer2);
    };
  }, [isVisible, startNumbers, departments]);*/
  return (
    <div className="w-full flex flex-col items-center" id="about">
      <h1 className="text-white bg-feup p-8 w-full text-center font-sofia font-bold md:text-5xl text-3xl mb-16">
        ABOUT US
      </h1>
      <div className="w-[90%] max-w-[1440px] flex flex-col">
        <div className="flex lg:flex-row flex-col gap-8 ">
          <div className="flex flex-1 flex-col gap-2">
            <h1 className="text-white font-sofia font-bold md:text-4xl text-3xl mb-8">
              PORTO SPACE TEAM
            </h1>
            <p className="text-white font-sofia text-xl font-light mb-4">
              We are an association made up of university students, from
              <span className="font-bold text-feup"> FEUP</span> (Faculty of
              Engineering of the University of Porto). Our mission is to produce
              meaningful research, while teaching aspiring engineers to become
              even better professionals.
            </p>
            <p className="text-white font-sofia text-xl font-light">
              Every day at Space Team is a new day where we try to push
              ourselves further, because we believe that challenge is the only
              way to create something groundbreaking, let it be a{" "}
              <span className="text-feup font-bold">
                hybrid-propellant rocket
              </span>{" "}
              or the next generation of space pioneers.
            </p>
          </div>
          <div className="flex-1 self-center">
            <img className="rounded shadow-xl" src={teamPhoto} alt="" />
          </div>
        </div>
        {/*<div className="text-white flex flex-row justify-between w-[90%] max-w-2xl self-center mt-12">
          <div
            onClick={() => {navigate("/members")}}
            ref={numbersDivRef}
            className="flex flex-col items-center flex-1 group hover:cursor-pointer"
          >
            <h1 className="text-white sm:text-6xl text-4xl font-sofia font-bold">
              {members}+
            </h1>
            <h1 className="text-white sm:text-4xl text-2xl group-hover:underline font-sofia font-semibold">
              Members
            </h1>
          </div>
          <div className="flex flex-col items-center flex-1">
            <h1 className="text-white sm:text-6xl text-4xl font-sofia font-bold">
              {departments}
            </h1>
            <h1 className="text-white sm:text-4xl text-2xl font-sofia font-semibold">
              Departments
            </h1>
          </div>
        </div>*/}
      </div>
    </div>
  );
};

/*const useOnScreen = (ref: RefObject<HTMLElement>) => {
  const [isIntersecting, setIntersecting] = useState(false);

  const observer = useMemo(
    () =>
      new IntersectionObserver(([entry]) =>
        setIntersecting(entry.isIntersecting)
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ref]
  );

  useEffect(() => {
    if (ref.current) {
      observer.observe(ref.current);
      return () => observer.disconnect();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return isIntersecting;
};*/

export default About;
