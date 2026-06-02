import { Link } from "react-router-dom";
export default function Header({color}) {
  const nav = [
    {name: "Home", path: "/home"},
    {name: "Portfolio", path: "/portfolio"},
    {name: "Contact", path: "/contact"}
  ];

  return(
    <nav className="absolute top-0 left-0  flex items-center space-x-10 px-20 py-5">
      {nav.map((item, index) => {
        const isActive = window.location.pathname === item.path;
        return(
          <Link to={item.path} key={index} className={`text-[${color}] font-bold text-2xl hover:text-[#db5570] ${isActive ? 'text-[#5c0a1a] text-2xl underline' : ''}`}>
            {item.name}
          </Link>
        )
      })} 
    </nav>
  )
}