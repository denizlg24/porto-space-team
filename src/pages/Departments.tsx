import marketingIcon from "../assets/icon-marketing.png";
import logisticsIcon from "../assets/icon-logistcs.png";
import mechanicsIcon from "../assets/icon-mechanics.png";
import electricalIcon from "../assets/icon-electrical.png";
import { useNavigate } from "react-router-dom";

const Departments = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full flex flex-col items-center" id="departments">
      <h1 className="text-white bg-feup p-8 w-full text-center font-sofia font-bold md:text-5xl text-3xl mb-16">
        DEPARTMENTS
        <p className="font-light text-xl">(Click each icon for details)</p>
      </h1>
      <div className="flex flex-wrap gap-8 w-[90%] max-w-[1440px] justify-center">
        <div
          onClick={() => {
            navigate("/department/marketing");
          }}
          className="flex-1 group flex flex-col items-center hover:scale-105 hover:cursor-pointer transition-transform"
        >
          <img
            className="md:max-w-[16rem] max-w-[8rem]"
            src={marketingIcon}
            alt=""
          />
          <h1 className="text-white font-sofia font-bold md:text-xl text-md w-full text-center mt-4 group-hover:underline">
            MARKETING & HUMAN RESOURCES
          </h1>
        </div>
        <div
          onClick={() => {
            navigate("/department/logistics");
          }}
          className="flex-1 group flex flex-col items-center hover:scale-105 hover:cursor-pointer transition-transform"
        >
          <img
            className="md:max-w-[16rem] max-w-[8rem]"
            src={logisticsIcon}
            alt=""
          />
          <h1 className="text-white font-sofia font-bold md:text-xl text-md w-full text-center mt-4 group-hover:underline">
            LOGISTICS & SPONSORS
          </h1>
        </div>
        <div
          onClick={() => {
            navigate("/department/mechanics");
          }}
          className="flex-1 group flex flex-col items-center hover:scale-105 hover:cursor-pointer transition-transform"
        >
          <img
            className="md:max-w-[16rem] max-w-[8rem]"
            src={mechanicsIcon}
            alt=""
          />
          <h1 className="text-white font-sofia font-bold md:text-xl text-md w-full text-center mt-4 group-hover:underline">
            MECHANICAL DEPARTMENT
          </h1>
        </div>
        <div
          onClick={() => {
            navigate("/department/electrical");
          }}
          className="flex-1 group flex flex-col items-center hover:scale-105 hover:cursor-pointer transition-transform"
        >
          <img
            className="md:max-w-[16rem] max-w-[8rem]"
            src={electricalIcon}
            alt=""
          />
          <h1 className="text-white font-sofia font-bold md:text-xl text-md w-full text-center mt-4 group-hover:underline">
            ELECTRICAL DEPARTMENT
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Departments;
