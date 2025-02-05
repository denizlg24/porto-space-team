import inegiLogo from "../assets/inegi_logo.png";
import boschLogo from "../assets/bosch_logo.png";
import hansaLogo from "../assets/hanza_logo.png";
import esssLogo from "../assets/esss_logo.png";
import altiumLogo from "../assets/altium_logo.png";
import nTopoLogo from "../assets/ntopo_logo.png";
import valispace from "../assets/vali_logo.png";
import feup from "../assets/LOGO-AEFEUP.png";
import jointhespace from "../assets/join_logo.png";
import magma from "../assets/magma_logo.png";
import neem from "../assets/neem_logo.png";
import fixpacos from "../assets/fixpacos.png";
import haas from "../assets/haas.png";
import inductiva from "../assets/inductiva.png";
import { useNavigate } from "react-router-dom";

const Partners = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full flex flex-col items-center" id="partners">
      <h1 className="text-white bg-feup p-8 w-full text-center font-sofia font-bold md:text-5xl text-3xl mb-16">
        PARTNERS
        <p className="font-light text-xl">(Click each icon for details)</p>
      </h1>
      <div className="flex flex-col lg:flex-row gap-8 w-[90%] max-w-[1440px] justify-center">
        <div className="flex flex-col items-center gap-4 flex-1">
          <h1 className="text-white md:text-4xl text-2xl text-center">
            SPONSORS
          </h1>
          <div className="flex flex-row gap-2 justify-center w-full items-center">
            <div className="flex flex-col gap-2 items-center">
              <img
                onClick={() => {
                  navigate("/partner/0");
                }}
                src={inegiLogo}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full bg-[#DBDBDB] rounded p-2 aspect-square object-contain"
                alt=""
              />
              <img
                onClick={() => {
                  navigate("/partner/15");
                }}
                src={fixpacos}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full p-3 bg-[#DBDBDB] rounded aspect-square object-contain"
                alt=""
              />
            </div>
            <div className="flex flex-col gap-2 items-start h-full">
              <img
                onClick={() => {
                  navigate("/partner/2");
                }}
                src={hansaLogo}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full bg-[#DBDBDB] rounded p-2 aspect-square object-contain"
                alt=""
              />
            </div>
            <div className="flex flex-col gap-2 items-center">
              <img
                onClick={() => {
                  navigate("/partner/4");
                }}
                src={boschLogo}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full bg-[#DBDBDB] rounded aspect-square object-contain"
                alt=""
              />
              <img
                onClick={() => {
                  navigate("/partner/14");
                }}
                src={haas}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] p-2 w-full bg-[#DBDBDB] rounded aspect-square object-contain"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-4 flex-1">
          <h1 className="text-white md:text-4xl text-2xl text-center">
            SOFTWARE PROVIDERS
          </h1>
          <div className="flex flex-row gap-2 justify-center w-full items-center">
            <div className="flex flex-col gap-2 items-center">
              <img
                onClick={() => {
                  navigate("/partner/5");
                }}
                src={esssLogo}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full bg-[#DBDBDB] rounded p-2 aspect-square object-contain"
                alt=""
              />
              <img
                onClick={() => {
                  navigate("/partner/6");
                }}
                src={altiumLogo}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full bg-[#DBDBDB] rounded p-2 aspect-square object-contain"
                alt=""
              />
            </div>
            <div className="flex flex-col gap-2 items-center">
              <img
                onClick={() => {
                  navigate("/partner/7");
                }}
                src={nTopoLogo}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full bg-[#DBDBDB] rounded p-2 aspect-square object-contain"
                alt=""
              />
              <img
                onClick={() => {
                  navigate("/partner/8");
                }}
                src={valispace}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full bg-[#DBDBDB] rounded p-2 aspect-square object-contain"
                alt=""
              />
            </div>
            <div className="flex flex-col justify-center items-center">
              <img
                onClick={() => {
                  navigate("/partner/13");
                }}
                src={inductiva}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full bg-[#DBDBDB] rounded aspect-square object-contain"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-4 flex-1">
          <h1 className="text-white md:text-4xl text-2xl text-center">
            INSTITUTIONAL
          </h1>
          <div className="flex flex-row-reverse lg:flex-row gap-2 justify-center w-full items-center">
            <div className="flex flex-col gap-2 items-center">
              <img
                onClick={() => {
                  navigate("/partner/12");
                }}
                src={neem}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full bg-[#DBDBDB] p-2 rounded aspect-square object-contain"
                alt=""
              />
              <img
                onClick={() => {
                  navigate("/partner/9");
                }}
                src={feup}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full bg-[#DBDBDB] p-2 rounded aspect-square object-contain"
                alt=""
              />
            </div>
            <div className="flex flex-col gap-2 items-center">
              <img
                onClick={() => {
                  navigate("/partner/10");
                }}
                src={jointhespace}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full bg-[#DBDBDB] rounded p-2 aspect-square object-contain"
                alt=""
              />
              <img
                onClick={() => {
                  navigate("/partner/11");
                }}
                src={magma}
                className="hover:cursor-pointer hover:scale-105 transition-transform max-w-[6rem] w-full bg-[#DBDBDB] rounded p-2 aspect-square object-contain"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partners;
