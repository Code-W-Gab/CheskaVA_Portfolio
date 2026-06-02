import pd from '/PD.png';
export default function Portfolio() {
  return(
    <main className="min-h-screen bg-[#3e000d] px-30 py-10 flex flex-col justify-center gap-15">
      <h1 className="text-6xl font-bold text-[#feebd1] text-center">Portfolio</h1>
      <div className="grid grid-cols-3 gap-10 mt-10">
        <div className="text-white border-4 border-[#feebd1] w-full rounded-2xl bg-[#1d0208]">
          <div>
            <img src={pd} className="w-full h-80 object-cover rounded-t-xl"/>
          </div>
          <div className="flex items-center justify-between px-4 bg-[#ffeac9] text-[#3e000d] py-4 rounded-b-xl font-bold border-t-2 border-[#3e000d]">
            <p>Social Media Management</p>
            <button className='bg-[#3e000d] text-[#feebd1] font-bold py-2 px-6 rounded-2xl hover:bg-[#5c0a1a]'>View Project</button>
          </div>
        </div>

        <div className="text-white border-4 border-[#feebd1] w-full rounded-2xl bg-[#1d0208]">
          <div>
            <img src={pd} className="w-full h-80 object-cover rounded-t-xl"/>
          </div>
          <div className="flex items-center justify-between px-4 bg-[#ffeac9] text-[#3e000d] py-4 rounded-b-xl font-bold border-t-2 border-[#3e000d]">
            <p>Social Media Management</p>
            <button className='bg-[#3e000d] text-[#feebd1] font-bold py-2 px-6 rounded-2xl hover:bg-[#5c0a1a]'>View Project</button>
          </div>
        </div>

        <div className="text-white border-4 border-[#feebd1] w-full rounded-2xl bg-[#1d0208]">
          <div>
            <img src={pd} className="w-full h-80 object-cover rounded-t-xl"/>
          </div>
          <div className="flex items-center justify-between px-4 bg-[#ffeac9] text-[#3e000d] py-4 rounded-b-xl font-bold border-t-2 border-[#3e000d]">
            <p>Social Media Management</p>
            <button className='bg-[#3e000d] text-[#feebd1] font-bold py-2 px-6 rounded-2xl hover:bg-[#5c0a1a]'>View Project</button>
          </div>
        </div>

        <div className="text-white border-4 border-[#feebd1] w-full rounded-2xl bg-[#1d0208]">
          <div>
            <img src={pd} className="w-full h-80 object-cover rounded-t-xl"/>
          </div>
          <div className="flex items-center justify-between px-4 bg-[#ffeac9] text-[#3e000d] py-4 rounded-b-xl font-bold border-t-2 border-[#3e000d]">
            <p>Social Media Management</p>
            <button className='bg-[#3e000d] text-[#feebd1] font-bold py-2 px-6 rounded-2xl hover:bg-[#5c0a1a]'>View Project</button>
          </div>
        </div>

        <div className="text-white border-4 border-[#feebd1] w-full rounded-2xl bg-[#1d0208]">
          <div>
            <img src={pd} className="w-full h-80 object-cover rounded-t-xl"/>
          </div>
          <div className="flex items-center justify-between px-4 bg-[#ffeac9] text-[#3e000d] py-4 rounded-b-xl font-bold border-t-2 border-[#3e000d]">
            <p>Social Media Management</p>
            <button className='bg-[#3e000d] text-[#feebd1] font-bold py-2 px-6 rounded-2xl hover:bg-[#5c0a1a]'>View Project</button>
          </div>
        </div>
      </div>
    </main>
  )
}