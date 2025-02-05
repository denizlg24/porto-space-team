import { useEffect } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";

type Props = {
  title: string;
  icon: string;
  work: string;
  goals: string;
  padding?: string;
};
const Partner = (props: Props) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const navigate = useNavigate();
  return (
    <div className="w-full flex flex-col items-center pt-20 min-h-[calc(100vh-10rem)]">
      <div className="w-[90%] max-w-[1440px] flex flex-col items-center">
        <div className="flex flex-row items-center relative w-full">
          <IoMdArrowRoundBack
            onClick={() => {
              navigate(-1);
            }}
            className="w-[2rem] h-full absolute sm:mb-12 mb-4 aspect-square justify-self-start text-white hover:cursor-pointer transition-all hover:scale-125"
          />
          <h1 className="text-white py-8 w-full text-center font-sofia font-bold md:text-5xl text-3xl sm:mb-12 mb-4">
            {props.title}
          </h1>
        </div>
        <div className="flex md:flex-row flex-col w-full gap-8 items-strech">
          <div className="flex flex-[0.5] max-w-[60%] self-center">
            <img
              className={`bg-[#DBDBDB] rounded ${
                props.padding ? props.padding : "p-2"
              } aspect-square object-contain w-full`}
              src={props.icon}
              alt=""
            />
          </div>
          <div className="flex flex-col flex-1 justify-evenly">
            <div className="flex flex-col">
              <h1 className="text-white w-full text-left font-sofia font-bold md:text-3xl text-xl mb-4">
                THEIR WORK
              </h1>
              <p className="text-white w-full text-left font-sofia font-light md:text-2xl text-lg mb-4">
                {props.work}
              </p>
            </div>
            <div className="flex flex-col">
              <h1 className="text-white w-full text-left font-sofia font-bold md:text-3xl text-xl mb-4">
                OUR GOALS WITH {props.title}
              </h1>
              <p className="text-white w-full text-left font-sofia font-light md:text-2xl text-lg mb-4">
                {props.goals}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partner;
