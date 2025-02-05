import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";
type Props = {
  title: string;
  icon: string;
  work: string;
  workList: string[];
  goalList: string[];
};
const Department = (props: Props) => {
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="w-full flex flex-col items-center pt-20 min-h-[calc(100vh-10rem)]">
      <div className="w-[90%] max-w-[1440px] flex flex-col items-center">
        <div className="flex flex-row items-center w-full relative">
          <IoMdArrowRoundBack
            onClick={() => {
              navigate(-1);
            }}
            className="w-[2rem] absolute h-full sm:mb-12 mb-4 aspect-square justify-self-start text-white hover:cursor-pointer transition-all hover:scale-125"
          />
          <h1 className="text-white justify-self-center py-8 w-full text-center font-sofia font-bold md:text-5xl text-3xl sm:mb-12 mb-4">
            {props.title}
          </h1>
        </div>
        <div className="flex md:flex-row flex-col w-full gap-8 items-center">
          <div className="flex flex-[0.5] max-w-[60%]">
            <img src={props.icon} alt="" />
          </div>
          <div className="flex flex-col flex-1">
            <h1 className="text-white w-full text-left font-sofia font-bold md:text-3xl text-xl mb-4">
              OUR WORK
            </h1>
            <p className="text-white w-full text-left font-sofia font-light md:text-2xl text-lg mb-4">
              {props.work}
            </p>
            <ul className="text-white ml-12 text-left font-sofia font-light md:text-2xl text-lg list-disc mb-4">
              {props.workList.map((point) => {
                return <li key={point}>{point}</li>;
              })}
            </ul>
            <h1 className="text-white w-full text-left font-sofia font-bold md:text-3xl text-xl mb-4">
              OUR GOALS
            </h1>
            <ul className="text-white ml-12 text-left font-sofia font-light md:text-2xl text-lg list-disc mb-4">
              {props.goalList.map((point) => {
                return <li key={point}>{point}</li>;
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Department;
