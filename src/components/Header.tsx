import pic2 from "../assets/images/pic2.png";
import About from "./About";
function Header() {
  return (
    <>
      <div className="flex justify-between space-x-28 px-28 py-12 h-[650px] bg-pink-50 rounded-bl-[300px] mb-6">
        <div className="flex flex-col space-y-4">
          <h1>⚡Hello!, I'am a</h1>
          <p className="text-8xl font-bold">FullStack Developer</p>
          <p className="text-xl mt-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis
            excepturi, tempore voluptatum consectetur doloremque quas quod.
            Nesciunt ullam dolor itaque eos consectetur molestiae? Reprehenderit
            atque explicabo autem? Cum, non fuga?
          </p>
          <button className="bg-gradient-to-tr from-blue-500 via-indigo-600 to-pink-600 text-white p-2 rounded-lg cursor-pointer mt-4 w-[200px] h-[50px]">
            Download CV
          </button>
        </div>
        <div className="w-[100%] h-[550px] overflow-hidden rounded-full ">
          <img
            src={pic2}
            alt="Franck Bilo'o"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <About/>
    </>
  );
}

export default Header;
