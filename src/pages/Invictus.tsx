import icon from "../assets/invictus.png";
import BulletPoint from "../components/BulletPoint";

const Invictus = () => {
  return (
    <div className="w-full flex flex-col items-center min-h-[calc(100vh-10rem)]">
      <h1
        id="invictus"
        className="text-white bg-feup p-8 w-full text-center font-sofia font-bold md:text-5xl text-3xl mb-16"
      >
        INVICTUS
      </h1>
      <div className="w-[90%] max-w-[1440px] flex flex-col items-center">
        <div className="flex md:flex-row flex-col w-full gap-8 items-center">
          <div className="flex flex-[0.5] max-w-[60%]">
            <img
              src={icon}
              className="border-[2px] border-gray-900 rounded-full"
              alt=""
            />
          </div>
          <div className="flex flex-col flex-1">
            <h1 className="text-white w-full text-left font-sofia font-bold md:text-3xl text-xl mb-4">
              WHAT IS INVICTUS?
            </h1>
            <ul className="text-white ml-12 text-left font-sofia font-light md:text-2xl text-lg list-disc mb-4">
              <BulletPoint className="mb-2" text="" delay={1}>
                Invictus is our{" "}
                <span className="text-feup font-bold">first project</span>,
                where we aim to develop a hybrid propulsion model rocket to
                participate in{" "}
                <a href="#euroc" className="text-feup font-bold">
                  EuRoC 2024
                </a>
                , with an apogee of{" "}
                <span className="text-feup font-bold">3000 meters</span>, in the
                SRAD category
              </BulletPoint>
            </ul>
            <h1 className="text-white w-full text-left font-sofia font-bold md:text-3xl text-xl mb-4">
              MAIN FEATURES?
            </h1>
            <ul className="text-white ml-12 text-left font-sofia font-light md:text-2xl text-lg list-disc mb-4">
              <BulletPoint className="mb-2" text="" delay={2}>
                <p>
                  <span className="text-feup font-bold">SRAD</span> stands for
                  Student Research and Developed, which means that we are
                  designing the entirety of our rocket from scratch!
                </p>
                <p className="ml-4 mt-2">
                  This means that we need to build{" "}
                  <span className="text-feup font-bold">
                    computational models
                  </span>{" "}
                  and perform many experimental tests to valid every component
                  and system of the rocket
                </p>
              </BulletPoint>
              <BulletPoint className="mb-2" text="" delay={3}>
                <p>
                  <span className="text-feup font-bold">Hybrid propulsion</span>{" "}
                  systems function on the basis of mixing a solid propellant
                  with a liquid oxidant.
                </p>
                <p className="ml-4 mt-2">
                  They are a step above of solid propulsion, in terms of
                  complexity, and require much more testing, and an accurate
                  electromechanical system to control oxidant flow
                </p>
              </BulletPoint>
              <BulletPoint className="mb-2" text="" delay={4}>
                <p>
                  <span className="text-feup font-bold">
                    3000 meters as our desired apogee
                  </span>
                  , we expect that our rocket will be about 5 meters tall!
                </p>
                <p className="ml-4 mt-2">
                  Due to the weight of the hybrid propulsion system, we must
                  carefully balance height, diameter and weight, to ensure that
                  we can reach the 3000 meters!
                </p>
              </BulletPoint>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Invictus;
