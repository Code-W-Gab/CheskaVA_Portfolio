import pic from '/me.png';
export default function About() {
  return(
    <main className="min-h-screen flex flex-col justify-center gap-15 bg-[#feebd1] px-30 py-10">
      <h1 className="text-6xl font-bold text-[#3e000d] text-center">About Me</h1>
      <div className="flex items-center justify-center gap-50 mt-10">
        <div className="bg-[#3e000d] size-100 rounded-md">
          <img src={pic} className="w-full h-full object-cover rounded-md"/>
        </div>
        <div className="space-y-10 w-150 text-xl tracking-wide">
          <p>I'm Francheska Recierdo, an aspiring Virtual Assistant with a strong interest in social media management, content creation, and administrative support. I enjoy helping businesses stay organized and visually consistent by creating engaging content, managing schedules, and using tools like Canva and Google Workspace. </p>
          <p>Although I am still building my professional experience, I am highly motivated, detail-oriented, and eager to learn and grow in a real work environment where I can contribute value and develop my skills further.</p>
        </div>
      </div>
    </main>
  )
}