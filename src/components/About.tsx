import pic2 from "../assets/images/pic2.png";
import { ComputerIcon, SquareCheckIcon, TimerIcon } from "lucide-react";
import Services from "./Services";
function About() {
  return (
    <>
      <div className="flex justify-between space-x-28 px-28 py-12 h-[650px] bg-pink-50 rounded-tr-[300px] mt-8 ">
        <div className="w-[100%] h-[550px] overflow-hidden rounded-full ">
          <img
            src={pic2}
            alt="Franck Bilo'o"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col space-y-4">
          <h1 className=" mt-4"> ⚡About Me</h1>
          <p className="text-6xl font-bold">I Can Design Anything You Want</p>
          <p className="mt-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis
            excepturi, tempore voluptatum consectetur doloremque quas quod.
            Nesciunt ullam dolor itaque eos consectetur molestiae? Reprehenderit
            atque explicabo autem? Cum, non fuga?
          </p>
          <div className="flex space-x-28 mt-4">
            <div className="flex space-x-4 items-center">
              <ComputerIcon
                size={36}
                color="white"
                className="bg-gradient-to-tr from-blue-500 via-indigo-600 to-pink-600 p-2 rounded-lg cursor-pointer"
              />
              <div>
                <h1 className="font-bold text-pink-500 text-xl">20+</h1>
                <p className="font-bold text-xl">Projects Completed</p>
              </div>
            </div>
            <div className="flex space-x-4 items-center">
              <TimerIcon
                size={36}
                color="white"
                className="bg-gradient-to-tr from-blue-500 via-indigo-600 to-pink-600 p-2 rounded-lg cursor-pointer"
              />
              <div>
                <h1 className="font-bold text-pink-500 text-xl">3+</h1>
                <p className="font-bold text-xl">Years of Experience</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="flex items-center space-x-4">
              <SquareCheckIcon size={24} color="pink" />
              <p>Work simple and cline design</p>
            </div>
            <div className="flex items-center space-x-4">
              <SquareCheckIcon size={24} color="pink" />
              <p>Web Design Full stack</p>
            </div>
            <div className="flex items-center space-x-4">
              <SquareCheckIcon size={24} color="pink" />
              <p>New idea and user friendly design</p>
            </div>
            <div className="flex items-center space-x-4">
              <SquareCheckIcon size={24} color="pink" />
              <p>Unlimited Revisions</p>
            </div>
          </div>
          <button className="bg-gradient-to-tr from-blue-500 via-indigo-600 to-pink-600 text-white p-2 rounded-lg cursor-pointer mt-4 w-[200px] h-[50px]">
            Download CV
          </button>
        </div>
      </div>
      <Services/>
    </>
  );
}

export default About;
