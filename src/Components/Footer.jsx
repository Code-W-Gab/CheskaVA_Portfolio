import { Link } from "react-router-dom";
export default function Footer() {
  return(
    <main className="h-full flex flex-col justify-center">
      <h1 className="text-6xl font-bold text-center bg-[#3e000d] text-[#feebd1] py-10">WORK WITH ME</h1>
      <div className="flex justify-between bg-[#feebd1] text-[#3e000d] py-10 px-30">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold">Francheska</h1>
          <div className="text-xl tracking-wide">
            <p>Based in the Philippines</p>
            <p>Open for International Clients</p>
            <p>Replies within 24 hours</p>
            <div className="mt-2 flex items-center gap-2">
              <Link to="https://www.facebook.com/francheskareario.recierdo" target="_blank" className="rounded-full size-10">
                <img src={"https://upload.wikimedia.org/wikipedia/commons/e/ee/Logo_de_Facebook.png"} className="w-full h-full object-cover rounded-full border-4 border-[#feebd1]"/>
              </Link>
              <Link to="https://www.instagram.com/foxy.cheska?igsh=bzVuYjdtODE5bmFq" className="rounded-full size-10">
                <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-LEWI88wVZBQZ4YmnUfwXBQb02j8DbJL--g&s"} className="w-full h-full object-cover rounded-full border-4 border-[#feebd1]"/>
              </Link>
              <Link to="mailto:mafrancheskareario@gmail.com" target="_blank" className="rounded-full size-10">
                <img src={"https://i.redd.it/whats-your-opinion-on-the-new-google-logos-for-gmail-meet-v0-o11o9puv8xu51.jpg?width=400&format=pjpg&auto=webp&s=f6797b153924279264f69aa679b9c0bc1de6add0"} className="w-full h-full object-cover rounded-full border-4 border-[#feebd1]"/>
              </Link>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <h1 className="text-6xl font-bold ">Contacts</h1>
          <div className="text-xl tracking-wide">
            <p>+639562255180</p>
            <p>mafrancheskareario@gmail.com</p>
            <p>Ma. Francheska R. Recierdo </p>
          </div>
        </div>
      </div>
    </main>
  )
}