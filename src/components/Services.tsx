import {
  AppWindow,
  BriefcaseBusiness,
  Figma,
  HandshakeIcon,
  HardHat,
  Monitor,
  Settings,
  SquarePen,
  TabletSmartphone,
} from "lucide-react";
import Resume from "./Resume";

function Services() {
  return (
    <>
      <div className="flex flex-col items-center  mt-10">
        <div className="flex items-center flex-col space-y-2">
          <div className="flex space-x-4 items-center">
            <BriefcaseBusiness
              size={36}
              color="white"
              className="bg-gradient-to-tr from-blue-500 via-indigo-600 to-pink-600 p-2 rounded-lg cursor-pointer"
            />
            <h1>My Services</h1>
          </div>
          <p className="text-6xl font-bold">Services I offer</p>
        </div>
        <div className="grid grid-cols-4 items-center space-x-6 space-y-4 py-12 ">
          <div className="w-[300px] h-[280px] p-8 hover:bg-pink-50 hover:rotate-x-12 cursor-pointer rounded-sm border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <SquarePen size={38} color="pink" />
            <p className="font-bold text-xl">Web Design</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
          <div className="w-[300px] h-[280px] p-8 cursor-pointer hover:bg-pink-50 hover:rotate-x-12 rounded-sm border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <TabletSmartphone size={38} color="pink" />
            <p className="font-bold text-xl">Mobile App</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
          <div className="w-[300px] h-[280px] p-8 cursor-pointer hover:bg-pink-50 hover:rotate-x-12 rounded-sm border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <Monitor size={38} color="pink" />
            <p className="font-bold text-xl">Web Development</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
          <div className="w-[300px] h-[280px] p-8 hover:bg-pink-50 hover:rotate-x-12 cursor-pointer rounded-sm border-[0.5px] border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <Figma size={38} color="pink" />
            <p className="font-bold text-xl">Graphic Design</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
          <div className="w-[300px] h-[280px] p-8 cursor-pointer hover:bg-pink-50 hover:rotate-x-12 rounded-sm border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <HandshakeIcon size={38} color="pink" />
            <p className="font-bold text-xl">Business Strategy</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
          <div className="w-[300px] h-[280px] p-8 cursor-pointer hover:bg-pink-50 hover:rotate-x-12 rounded-sm border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <AppWindow size={38} color="pink" />
            <p className="font-bold text-xl">App Development</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
          <div className="w-[300px] h-[280px] p-8 cursor-pointer hover:bg-pink-50 hover:rotate-x-12 rounded-sm border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <Settings size={38} color="pink" />
            <p className="font-bold text-xl">SEO Optimization</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
          <div className="w-[300px] h-[280px] p-8 hover:bg-pink-50 hover:rotate-x-12 cursor-pointer rounded-sm border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <HardHat size={38} color="pink" />
            <p className="font-bold text-xl">Technical Support</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
        </div>
      </div>
      <Resume />
    </>
  );
}

export default Services;
