import { Presentation, Laptop, MonitorPlay, LayoutGrid, TabletSmartphone, Globe } from "lucide-react";

export default function Services() {
  return(
    <main className="min-h-screen bg-[#3e000d] px-30 py-10 text-[#feebd1] flex flex-col justify-center gap-15">
      <h1 className="text-6xl font-bold text-[#feebd1] text-center">Services I Offer</h1>
      <div className="grid grid-cols-3 gap-10 mt-10">
        <div className="border-4 p-10 rounded-2xl bg-[#1d0208] space-y-8">
          <h1 className="text-2xl font-bold text-center">Social Media Management</h1>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div div className="rounded-full size-8">
                <img src={"https://cdn.vectorstock.com/i/1000v/17/51/tiktok-app-symbol-vector-34711751.jpg"} className="w-full h-full object-cover rounded-full border-2 border-[#feebd1]"/>
              </div>
              <h3 className="text-2xl font-bold">Tiktok</h3>
            </div>
            <p>Creating engaging short-form content ideas and maintaining consistent brand presence.</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div div className="rounded-full size-8">
                <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-LEWI88wVZBQZ4YmnUfwXBQb02j8DbJL--g&s"} className="w-full h-full object-cover rounded-full border-2 border-[#feebd1]"/>
              </div>
              <h3 className="text-2xl font-bold">Instagram</h3>
            </div>
            <p>Designing aesthetic posts, writing captions, and organizing content schedules.</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div div className="rounded-full size-8">
                <img src={"https://upload.wikimedia.org/wikipedia/commons/e/ee/Logo_de_Facebook.png"} className="w-full h-full object-cover rounded-full border-2 border-[#feebd1]"/>
              </div>
              <h3 className="text-2xl font-bold">Facebook</h3>
            </div>
            <p>Managing branded content and creating visually consistent page posts.</p>
          </div>
        </div>

        <div className="border-4 p-10 rounded-2xl bg-[#1d0208] space-y-8">
          <h1 className="text-2xl font-bold text-center">Graphic Design</h1>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Presentation size={28}/>
              <h3 className="text-2xl font-bold">Presentation and Designs</h3>
            </div>
            <p>Creating clean, visually appealing, and organized presentation slides.</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Laptop size={28}/>
              <h3 className="text-2xl font-bold">Digital Graphics</h3>
            </div>
            <p>Designing social media posts, promotional materials, and branding visuals.</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <MonitorPlay size={28}/>
              <h3 className="text-2xl font-bold">Video Editing</h3>
            </div>
            <p>Editing short-form videos for social media content and promotional use..</p>
          </div>
        </div>

        <div className="border-4 p-10 rounded-2xl bg-[#1d0208] space-y-8">
          <h1 className="text-2xl font-bold text-center">UI Design</h1>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Globe size={28}/>
              <h3 className="text-2xl font-bold">Website Interface</h3>
            </div>  
            <p>Designing clean and user-friendly website layouts with modern aesthetics.</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <TabletSmartphone size={28}/>
              <h3 className="text-2xl font-bold">Mobile App Interface</h3>
            </div>
            <p>Creating simple and visually organized mobile app screen concepts.</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <LayoutGrid size={28}/>
              <h3 className="text-2xl font-bold">Wireframing & Layouts</h3>
            </div>
            <p>Designing clean and user-friendly website layouts with modern aesthetics.</p>
          </div>
        </div>

      </div>
    </main>
  )
}