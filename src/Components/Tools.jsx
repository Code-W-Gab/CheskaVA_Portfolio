export default function Tools() {
  const tools = [
    {
      name: "Canva",
      logo: "https://images-eds-ssl.xboxlive.com/image?url=4rt9.lXDC4H_93laV1_eHHFT949fUipzkiFOBH3fAiZZUCdYojwUyX2aTonS1aIwMrx6NUIsHfUHSLzjGJFxxo4K81Ei7WzcnqEk8W.MgwZKGOGyylNO5Zmpypx72dKW30JQijPB.R5zwcpxtBwH3OJlEQGtDjjqpeLMKnjHhi8-&format=source",
    },
    {
      name: "ChatGPT",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDZH7RyUSalXPozJigEDxsWFatFPdpT0yWmA&s",
    },
    {
      name: "Gemini",
      logo: "https://play-lh.googleusercontent.com/uwP_lqeeysPA7wbNPWYDhmnCpxNJF1AGJHHHbTHRKL3cXXatf1e_dJdwalU0hpZJwypid7suBO9JNJVPcjB-lGg",
    },
    {
      name: "Figma",
      logo: "https://miro.medium.com/1*UBZYjKJigowCJOK4SaHicw.jpeg",
    },
    { 
      name: "Notion",
      logo: "https://i.pinimg.com/736x/c2/26/94/c22694305649392ce6bc20bca929d291.jpg",
    }
  ];
  return(
    <main className="min-h-screen flex flex-col justify-center gap-40 bg-[#3e000d] px-30 py-10">
      <h1 className="text-6xl font-bold text-[#feebd1] text-center">Tools</h1>
      <div className=" flex items-center justify-center gap-15">
        {tools.map((tool, index) => (
          <div key={index} className="border-4 border-[#feebd1] p-10 w-60 h-85  rounded-2xl bg-[#1d0208] flex items-center justify-center">
            <div className="rounded-full size-30">
              <img src={tool.logo} alt={tool.name} className="w-full h-full object-cover rounded-full border-4 border-[#feebd1]"/>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}