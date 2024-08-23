import React, { useState, useEffect } from "react";
import { login } from "../../actions/auth.js";
import { useSelector , useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const isLogin = useSelector((state) => state.teacher.isLogin);
  const dispatch = useDispatch();
  const navigate = useNavigate();



  const handleSubmit = (e) => {
    e.preventDefault();
    const body = {
      username: user,
      password,
    };
    dispatch(login(body));
  };

  useEffect(() => {
    if (isLogin) {
      navigate("/home");
    }
  }, [isLogin]);

  return (
    <div className="flex justify-center">
      <section className="h-full">
        <div className="container h-full p-10">
          <div className="g-6 flex h-full flex-wrap items-center justify-center text-neutral-800 dark:text-neutral-200">
            <div className="w-full">
              <div className="block rounded-lg bg-white shadow-lg dark:bg-neutral-800">
                <div className="g-0 lg:flex lg:flex-wrap">
                  {/* <!-- Left column container--> */}
                  <div className="px-4 md:px-0 lg:w-6/12">
                    <div className="md:mx-6 md:p-12">
                      {/* <!--Logo--> */}
                      <div className="text-center">
                        <h4 className="mb-12 mt-1 pb-1 text-xl font-semibold">
                          Grade Master
                        </h4>
                      </div>

                      <form onSubmit={handleSubmit}>
                        <p className="mb-4">Please login to your account</p>

                        <div className="mb-4">
                          <label
                            className="block text-sm font-bold mb-2"
                            
                          >
                            User Name
                          </label>
                          <input
                            
                            id="user"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            value={user}
                            onChange={(e) => setUser(e.target.value)}
                          />
                        </div>

                        <div className="mb-6">
                          <label
                            className="block text-sm font-bold mb-2"
                            htmlFor="password"
                          >
                            Password
                          </label>
                          <input
                            type="password"
                            id="password"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                          />
                        </div>

                        <div className="mb-12 pb-1 pt-1 text-center">
                          <button
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                            type="submit"
                          >
                            Login
                          </button>
                        </div>

                      </form>
                    </div>
                  </div>

                  {/* <!-- Right column container with background and description--> */}
                  <div
                    className="flex items-center rounded-b-lg lg:w-6/12 lg:rounded-r-lg lg:rounded-bl-none"
                    style={{
                      background:
                        "linear-gradient(to right, #ee7724, #d8363a, #dd3675, #b44593)",
                    }}
                  >
                    <div className="px-4 py-6 text-white md:mx-6 md:p-12">
                      <h4 className="mb-6 text-xl font-semibold">
                        Welcome to GradeMaster
                      </h4>
                      <p className="text-sm  font-bold">
                        GradeMaster is your ultimate tool for managing student
                        grades, attendance, and assignments. Designed for
                        teachers, this application simplifies the process of
                        tracking academic performance, calculating final grades,
                        and generating detailed reports. Seamlessly import and
                        export data with CSV files and enjoy a streamlined user
                        experience.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
