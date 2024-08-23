import { useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();
  return (
    <div className="navbar bg-base-100">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">GradeMaster</a>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1">
          <li>
            <a onClick={()=>navigate('/')}>Home</a>
          </li>
          <li>
            <a onClick={()=>navigate('/courses')} >Courses</a>
          </li>
          <li>
            <a onClick={()=>navigate('/students')} >Students</a>
          </li>
        </ul>
      </div>
    </div>
  );
}
