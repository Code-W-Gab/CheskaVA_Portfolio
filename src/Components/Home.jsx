import { Link } from "react-router-dom";
import pic from '/me.png';
import Header from "./Header";

export default function Home() {
  return(
    <main className="min-h-screen relative">
      <Header color="#3e000d"/>
      <div className="flex">
        <div className="bg-[#feebd1] w-full min-h-screen  flex items-center px-20">
          <div>
            <div className="space-y-5">
              <h1 className="text-8xl font-bold text-[#3e000d] w-130">Francheska Recierdo</h1>
              <p className="text-[#3e000d] text-lg px-2">ASPIRING VIRTUAL ASSISTANT</p>
            </div>
            <div className="flex space-x-5 mt-30">
              <Link to="/portfolio" className="bg-[#3e000d] text-[#feebd1] font-bold py-3 px-10 rounded hover:bg-[#5c0a1a]">View Portfolio</Link>
              <Link to="/contact" className="bg-[#3e000d] text-[#feebd1] font-bold py-3 px-10 rounded hover:bg-[#5c0a1a]">Contact Me</Link>
            </div>
          </div>
        </div>
        <div className="bg-[#3e000d] w-full min-h-screen">
          <img src={pic} className="w-full h-full object-cover"/>
        </div>
      </div>
    </main>
  )
}