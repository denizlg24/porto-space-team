import About from "../pages/About";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Home from "../pages/Home";
import Departments from "../pages/Departments";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Members from "../pages/Members";
import Member from "../pages/Member";
import Department from "../pages/Department";
import marketingIcon from "../assets/icon-marketing.png";
import logisticsIcon from "../assets/icon-logistcs.png";
import mechanicsIcon from "../assets/icon-mechanics.png";
import electricalIcon from "../assets/icon-electrical.png";
import Partners from "../pages/Partners";
import Partner from "../pages/Partner";
import inegiLogo from "../assets/inegi_logo.png";
import boschLogo from "../assets/bosch_logo.png";
import hansaLogo from "../assets/hanza_logo.png";
import inesctcLogo from "../assets/inesc-tec-logo-13.png";
import sunLogo from "../assets/sun_logo.png";
import esssLogo from "../assets/esss_logo.png";
import altiumLogo from "../assets/altium_logo.png";
import nTopoLogo from "../assets/ntopo_logo.png";
import valispace from "../assets/vali_logo.png";
import feup from "../assets/LOGO-AEFEUP.png";
import jointhespace from "../assets/join_logo.png";
import magma from "../assets/magma_logo.png";
import Euroc from "../pages/Euroc";
import Invictus from "../pages/Invictus";
import neem from "../assets/neem_logo.png";
import fixpacos from "../assets/fixpacos.png";
import haas from "../assets/haas.png";
import inductiva from "../assets/inductiva.png";
import Newsletter from "../pages/Newsletter";

const Redirect = (props: { url: string }) => {
  setTimeout(function () {
    document.location.href = props.url;
  }, 250);
  return (
    <>
      <Header />
      <main></main>
    </>
  );
};

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/webmail"
            element={<Redirect url="https://webdomain03.dnscpanel.com:2096" />}
          />
          <Route
            path="/newsletter"
            element={
              <>
                <Header />
                <Newsletter />
              </>
            }
          />
          <Route
            path="/"
            element={
              <>
                <Header />
                <main>
                  <Home />
                  <About />
                  <Departments />
                  <Partners />
                  <Invictus />
                  <Euroc />
                  <Footer />
                </main>
              </>
            }
          />
          <Route
            path="/members"
            element={
              <>
                <Header />
                <main>
                  <Members />
                  <Footer />
                </main>
              </>
            }
          />
          <Route
            path="/member"
            element={
              <>
                <Header />
                <main>
                  <Member />
                  <Footer />
                </main>
              </>
            }
          />
          <Route path="/department">
            <Route
              path="marketing"
              element={
                <>
                  <Header />
                  <main>
                    <Department
                      title="MARKETING & HUMAN RESOURCES"
                      icon={marketingIcon}
                      work="The Marketing and Human Resources department is the bridge between PST and the world."
                      workList={[
                        "In the Marketing department, our students analyses the best way to convey the Porto Space Team’s image and are responsible for advertising",
                        "The Human Resources department takes care of the recruitment and management of issues regarding people in the organisation",
                      ]}
                      goalList={[
                        "Build a clear and transparent image of Porto Space Team",
                        "Help the Porto Space Team create its own identity",
                        "Create a harmonious environment among our team members",
                      ]}
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="logistics"
              element={
                <>
                  <Header />
                  <main>
                    <Department
                      title="LOGISTICS & SPONSORS"
                      icon={logisticsIcon}
                      work="The Logistics and Sponsors department works in order to obtain all the resources necessary for the work of the Porto Space Team."
                      workList={[
                        "The Logistical department plans and organises the team’s storage and transportation of materials",
                        "In the Sponsors department, our students gathers sponsors and communicates to the organisation gow to fulfill their needs",
                      ]}
                      goalList={[
                        "Find lasting sponsorships",
                        "Create good relationships with all kinds of partners",
                      ]}
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="mechanics"
              element={
                <>
                  <Header />
                  <main>
                    <Department
                      title="MECHANICAL DEPARTMENT"
                      icon={mechanicsIcon}
                      work="The Mechanical Engineering department is subdivided into six teams: Propulsion, Structures, Aerodynamics, Recovery, Ground Segment and Chemical Engineering. Its main tasks are as follow:"
                      workList={[
                        "Mechanical design and simulation of the rocket and all of its components",
                        "Planning and execution of every testing procedure necessary for the certification of the rocket",
                      ]}
                      goalList={[
                        "Design an efficient rocket, which balances performance, weight, energy consumption and production costs",
                        "Guarantee the successful flight and recovery of the rocket",
                      ]}
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="electrical"
              element={
                <>
                  <Header />
                  <main>
                    <Department
                      title="ELECTRICAL DEPARTMENT"
                      icon={electricalIcon}
                      work="The Electrical Engineering department is responsible for the development of many key systems in the rocket"
                      workList={[
                        "The telemetry and the sensor systems, which transmit and collect real-time data during flight and recovery",
                        "The power systems which ensures that all electronic components of the rocket are in uninterrupted operation",
                        "The design of our PCBs, with the goal of meeting the rocket’s specific requirements",
                      ]}
                      goalList={[
                        "Controlling and carefully observing the performance of the rocket’s subsystems during flight and recovery",
                        "Ensuring the correct operation of all electronic equipment on board and in the ground segment",
                      ]}
                    />
                    <Footer />
                  </main>
                </>
              }
            />
          </Route>
          <Route path="/partner">
            <Route
              path="0"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="INEGI"
                      icon={inegiLogo}
                      work="INEGI is a non-profit public-private institution specializing in technology-based research, innovation, technology transfer, consulting, and technological services to advance industry and the economy."
                      goals="INEGI is helping us with funding, component manufacturing and mentoring."
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="1"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="INESC TEC"
                      icon={inesctcLogo}
                      work="INESC TEC is a non-profit private association, with public utility status, dedicated to scientific research, technological development, technology transfer, advanced consulting, training, and pre-incubation of new technology-based companies."
                      goals="INESC TEC is sharing its knowledge with us through mentoring."
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="2"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="HANSA FLEX"
                      icon={hansaLogo}
                      work="Hansa Flex is a trusted global supplier of hydraulic system solutions, offering a range of products and services, from basic hydraulic hoses to the planning and installation of complex hydraulic systems."
                      goals="Hansa Flex is helping us build the hydraulic system of INVICTUS' hybrid motor"
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="3"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="SUN HYDRAULICS"
                      icon={sunLogo}
                      work="Sun Hydraulics is a leading designer and manufacturer of high-performance screw-in hydraulic cartridge valves and manifolds that control force, speed and motion as integral components in fluid power systems."
                      goals="Sun Hydraulics is helping us build the hydraulic system of INVICTUS' hybrid motor"
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="4"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="BOSCH"
                      icon={boschLogo}
                      work="Bosch is a renowned global company that provides a wide range of products and services, with a strong reputation for quality and reliability in various industries, spanning from automotive technology to industrial and consumer goods."
                      goals="Bosch is aiding us with funding and mentoring"
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="5"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="ESSS"
                      icon={esssLogo}
                      work="ESSS, headquartered in Florianópolis, Brazil, is a leading provider of advanced Computer-Aided Engineering (CAE) tools and custom software solutions, distinguished as an ANSYS Elite Channel Partner."
                      goals="The ESSS licenses allow us to perform complex numerical simulations including fluid flow and structural mechanics"
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="6"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="ALTIUM"
                      icon={altiumLogo}
                      work="Developing software to streamline the electronics product development and manufacturing process by connecting PCB designers, part suppliers, and manufacturers."
                      goals="The Altium Designer licenses allow us to design our own PCBs"
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="7"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="NTOPOLOGY"
                      icon={nTopoLogo}
                      work="nTopology is used to engineer mission-critical satellite and aerospace components, safer sports equipment, prosthetics changing the lives of patients across the globe, and other groundbreaking products redefining their industries."
                      goals="With our nTopology licenses, we are able to design lightweight structural components with enhanced resistance"
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="8"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="VALISPACE"
                      icon={valispace}
                      work="Valispace streamlines your entire engineering process, from requirements engineering to system design, test, verification, and validation."
                      goals="With our Valispace licenses, we are able to organize our teams work efficiently"
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="9"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="AEFEUP"
                      icon={feup}
                      work="AEFEUP is a student organization affiliated with FEUP (Faculdade de Engenharia da Universidade do Porto) dedicated to supporting and enhancing the student experience within the engineering faculty."
                      goals="The institutional support from AEFEUP is crucial, to keep a close relationship with FEUP's students"
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="10"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="JOIN THE SPACE"
                      icon={jointhespace}
                      work="Join.The.Space is a european organization aiming to create a network of all student associations dealing with aerospace engineering"
                      goals="Thanks to Join.The.Space, we are able to communicate with other student groups from all over Europe"
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="11"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="MAGMA STUDIO"
                      icon={magma}
                      work="Magma Studio bridges academia and the economy, fostering innovation and believing in the power of education for individual and national prosperity."
                      goals="Thanks to Magma Studio, we can provide our members with varied opportunities for personal development"
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="12"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="NEEM FEUP"
                      icon={neem}
                      work="NEEM FEUP is a youth association that advocates for Mechanical Engineering students at FEUP, enhancing their academic journey with pedagogical and recreational activities, aiming to be a cornerstone in the academic community."
                      goals="Establish a partnership capable of organizing significant events and enhancing the academic development of mechanical engineering students."
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="13"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="INDUCTIVA"
                      icon={inductiva}
                      work="Inductiva is a Portuguese business that focuses on software design. They build computational models to simulate, predict and optimize processes with the help of AI."
                      goals="Our goals with Inductiva Research Labs are to learn with them about their area of work as well as try to implement some of their strategies into our own project. They are also going to help us by providing the necessary computational power for us to run our simulations."
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="14"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="HAAS"
                      padding={"p-10"}
                      icon={haas}
                      work="Haas Automation is a company that focuses on the building of machine tools. Headquartered in Oxnard, California Haas is one of the leading businesses when it comes to the production of CNC machines. They are also the owners of the Haas F1 Team, one of the 10 teams that make up the F1 grid."
                      goals="Our goal with Haas is to develop a lasting relationship where we are able to learn the practises employed by one of the leading businesses in the area."
                    />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route
              path="15"
              element={
                <>
                  <Header />
                  <main>
                    <Partner
                      title="FIXPAÇOS"
                      padding={"p-16"}
                      icon={fixpacos}
                      work="Fixpaços is fastening material company providing a diverse range of solutions including screws, anchors, nuts, washers, and hardware, emphasizing high-quality products and strategic partnerships to stand out as the preferred choice for fastening needs."
                      goals="Fixpaços is aiding us with efficient manufacturing support, as our main fastener supplier."
                    />
                    <Footer />
                  </main>
                </>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
