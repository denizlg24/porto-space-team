import member0 from "../assets/individuais/0.jpg";
import member1 from "../assets/individuais/1.jpg";
import member2 from "../assets/individuais/2.jpg";
import member3 from "../assets/individuais/3.jpg";
import member4 from "../assets/individuais/4.jpg";
import member5 from "../assets/individuais/5.jpg";
import member6 from "../assets/individuais/6.jpg";
import member7 from "../assets/individuais/7.jpg";
import member8 from "../assets/individuais/8.jpg";
import member9 from "../assets/individuais/9.jpg";
import member10 from "../assets/individuais/10.jpg";
import member11 from "../assets/individuais/11.jpg";
import member12 from "../assets/individuais/12.jpg";
import member13 from "../assets/individuais/13.jpg";
import member14 from "../assets/individuais/14.jpg";
import member15 from "../assets/individuais/15.jpg";
import member16 from "../assets/individuais/16.jpg";
import member17 from "../assets/individuais/17.jpg";
import member18 from "../assets/individuais/18.jpg";
import member19 from "../assets/individuais/19.jpg";
import member20 from "../assets/individuais/20.jpg";
import member21 from "../assets/individuais/21.jpg";
import member22 from "../assets/individuais/22.jpg";
import member23 from "../assets/individuais/23.jpg";
import member24 from "../assets/individuais/24.jpg";
import member25 from "../assets/individuais/25.jpg";
import member26 from "../assets/individuais/26.jpg";
import member27 from "../assets/individuais/27.jpg";
import member28 from "../assets/individuais/28.jpg";
import member29 from "../assets/individuais/29.jpg";
import member30 from "../assets/individuais/30.jpg";
import member31 from "../assets/individuais/31.jpg";
import member32 from "../assets/individuais/32.jpg";
import member33 from "../assets/individuais/33.jpg";
import member34 from "../assets/individuais/34.jpg";
import member35 from "../assets/individuais/35.jpg";
import member36 from "../assets/individuais/36.jpg";
import { useNavigate } from "react-router-dom";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import unknown from "../assets/unknown.jpg";

const membersPictures = [
  member0,
  member1,
  member2,
  member3,
  member4,
  member5,
  member6,
  member7,
  member8,
  member9,
  member10,
  member11,
  member12,
  member13,
  member14,
  member15,
  member16,
  member17,
  member18,
  member19,
  member20,
  member21,
  member22,
  member23,
  member24,
  member25,
  member26,
  member27,
  member28,
  member29,
  member30,
  member31,
  member32,
  member33,
  member34,
  member35,
  member36,
];

const Members = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-10rem)] flex flex-col items-center w-full">
      <div className="w-[90%] max-w-[1440px] flex flex-col items-center pt-20">
        <h1 className="text-white p-8 font-sofia font-bold text-4xl">
          Our Team
        </h1>
        <p className="text-white py-8 font-sofia font-light text-2xl">
          Discover the essence of our company through the portraits of our
          dedicated team members. Each picture represents a unique blend of
          skills and talents that contribute to our collective success. Meet the
          individuals who inspire our innovation and hard work, driving our
          organization forward as a vibrant community.{" "}
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          {membersPictures.map((picture, index) => {
            return (
              <LazyLoadImage
                className="max-w-[5.5rem] w-full h-auto aspect-square rounded hover:scale-105 transition-transform hover:cursor-pointer select-none"
                onClick={() => {
                  navigate(`/member?key=${index}`);
                }}
                width="88"
                height="88"
                key={`picture-${index}`}
                src={picture}
                effect="blur"
                placeholderSrc={unknown}
                alt={`picture-${index}`}
              />
            );
          })}
        </div>
        <p className="text-white py-8 font-sofia font-light text-2xl">
          Among others...
        </p>
      </div>
    </div>
  );
};
export default Members;
