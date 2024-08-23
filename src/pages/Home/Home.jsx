import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChalkboardTeacher,
  faUserGraduate,
  faClipboardList,
  faCog,
} from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  const isLogin = useSelector((state) => state.teacher.isLogin);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLogin) {
      navigate("/");
    }
  }, [isLogin, navigate]);

  return (
    <div>
      {isLogin ? (
        <div className="flex flex-col justify-center items-center h-screen">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 w-full max-w-4xl">
            <button
              onClick={() => navigate("/courses")}
              className="btn glass h-48 text-2xl font-bold text-black shadow-md p-4 bg-opacity-70 rounded-md flex flex-col justify-center items-center"
            >
              <FontAwesomeIcon
                icon={faChalkboardTeacher}
                className="mb-2"
                size="2x"
                color="black"
              />
              Courses
            </button>
            <button className="btn glass h-48 text-2xl font-bold text-black shadow-md p-4 bg-opacity-70 rounded-md flex flex-col justify-center items-center" onClick={()=>navigate('/students')}>
               
              <FontAwesomeIcon
                icon={faUserGraduate}
                className="mb-2"
                size="2x"
                color="black"
              />
              Students
            </button>

          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-screen">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black shadow-md p-4 bg-opacity-70 rounded-md text-center">
            Redirecting to login...
          </h1>
        </div>
      )}
    </div>
  );
}
