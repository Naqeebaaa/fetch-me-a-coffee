import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex  flex-col gap-4 justify-center items-center text-white h-[44vh]">
        <div className="font-bold text-4xl">Buy Me a Coffee</div>
        <p>
          A crowdfunding platform for creators. Get funded by your fans and followers. Start now!
        </p>
        <div>
          <Link href={"/login"}>
          <button type="button" className="text-white bg-gradient-to-br
        from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 
        focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium 
        rounded-base text-sm px-4 py-2.5 
        text-center leading-5">Start Here</button>
        </Link>
        <Link href={"/about"}>
          <button type="button" className=" m-2  text-white bg-gradient-to-br
        from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 
        focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium 
        rounded-base text-sm px-4 py-2.5 
        text-center leading-5">Read more</button>
       </Link>
        </div>
      </div>
      <div className="bg-white h-1 opacity-10">
      </div>
      <div className="text-white container mx-auto  py-16 px-14">
        <h2 className="text-xl font-bold text-center mb-14">Your Fans can buy you a Coffee  </h2>
        <div className="flex gap-5 justify-around r">
          <div className="item space-y-3  flex flex-col items-center justify-center">

            <img className=" bg-slate-400 rounded-full text-black" width={100} src="/Working.gif" alt="" />
            <p className="font-bold">Fans want to help</p>
            <p className="text-center">Your fans are avialable for you to help you</p>
          </div>
        
        <div className="item space-y-3  flex flex-col items-center justify-center">
          <img className=" bg-slate-400 rounded-full text-black" width={100} src="/coin.gif" alt="" />
          <p className="font-bold">Fans want to help</p>
          <p className="text-center">Your fans are avialable for you to help you</p>
        </div>
      
      <div className="item space-y-3  flex flex-col items-center justify-center">
        <img className=" bg-slate-400 rounded-full text-black" width={100} src="/group.gif" alt="" />
        <p className="font-bold">Fans want to help</p>
        <p className="text-center">Your fans are avialable for you to help you</p>
      </div>
    </div >
        </div>


 <div className="bg-white h-1 opacity-10">
      </div>
        <div className="text-white container mx-auto py-16 px-14">
        <h2 className="text-xl font-bold text-center mb-14">Learn more about us</h2>
        <div className="flex gap-5 justify-around r">
          <div className="item space-y-3  flex flex-col items-center justify-center">

            <img className=" bg-slate-400 rounded-full text-black" width={100} src="/Working.gif" alt="" />
            <p className="font-bold">Fans want to help</p>
            <p className="text-center">Your fans are avialable for you to help you</p>
          </div>
        
        <div className="item space-y-3  flex flex-col items-center justify-center">
          <img className=" bg-slate-400 rounded-full text-black" width={100} src="/coin.gif" alt="" />
          <p className="font-bold">Fans want to help</p>
          <p className="text-center">Your fans are avialable for you to help you</p>
        </div>
      
      <div className="item space-y-3  flex flex-col items-center justify-center">
        <img className=" bg-slate-400 rounded-full text-black" width={100} src="/group.gif" alt="" />
        <p className="font-bold">Fans want to help</p>
        <p className="text-center">Your fans are avialable for you to help you</p>
      </div>
    </div >
        </div>
      </>
     
  );
}  