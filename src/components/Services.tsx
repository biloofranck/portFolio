import { BriefcaseBusiness, SquarePen } from "lucide-react";

function Services() {
  return (
    <>
      <div className="flex flex-col items-center space-x-28 px-28 py-12 mt-12">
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
        <div className="grid grid-cols-3 gap-4">
          <div className="w-[300px] h-[220px] p-4 rounded-xl border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <SquarePen size={24} color="pink" />
            <p className="font-medium">Web Design</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
          <div className="w-[300px] h-[220px] p-4 rounded-xl border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <SquarePen size={24} color="pink" />
            <p className="font-medium">Web Design</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
          <div className="w-[300px] h-[220px] p-4 rounded-xl border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <SquarePen size={24} color="pink" />
            <p className="font-medium">Web Design</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
          <div className="w-[300px] h-[220px] p-4 rounded-xl border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <SquarePen size={24} color="pink" />
            <p className="font-medium">Web Design</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
          <div className="w-[300px] h-[220px] p-4 rounded-xl border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <SquarePen size={24} color="pink" />
            <p className="font-medium">Web Design</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>
          <div className="w-[300px] h-[220px] p-4 rounded-xl border border-pink-500 flex flex-col items-center justify-center space-y-2 text-center">
            <SquarePen size={24} color="pink" />
            <p className="font-medium">Web Design</p>
            <p className="text-sm">
              Hen our power of choice is untrammelled and when nothing prevents
              our being able
            </p>
          </div>


        </div>
      </div>
    </>
  );
}

export default Services;
