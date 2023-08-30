import React, { useEffect } from "react";
import state from "../../store/state";
import { useSnapshot } from "valtio";
import UpdateProfile from "../../components/UpdateProfile";
import Doc from "../../assets/doc-round_svgrepo.com.svg";
import { BsEye, BsThreeDotsVertical } from "react-icons/bs";
import { BiEditAlt } from "react-icons/bi";

const MyResume = () => {
  const snap = useSnapshot(state);
  useEffect(() => {
    state.tab = "myResume";
    return () => {
      state.tab = "";
    };
  }, []);

  // This is function renders skills for skill section
  const Skills = () => {
    return (
      <div className="gap-4 mt-4 grid grid-cols-3 sm:grid-cols-4 md:flex">
        <span className="border border-dblue px-4 md:px-6 py-2 rounded-md text-center">
          Agile
        </span>
        <span className="border border-dblue px-4 md:px-6 py-2 rounded-md text-center">
          C#
        </span>
        <span className="border border-dblue px-4 md:px-6 py-2 rounded-md text-center">
          Java
        </span>
        <span className="border border-dblue px-4 md:px-6 py-2 rounded-md text-center">
          HTML
        </span>
        <span className="border border-dblue px-4 md:px-6 py-2 rounded-md text-center">
          UI/UX
        </span>
        <span className="border border-dblue px-4 md:px-6 py-2 rounded-md text-center">
          Leadership
        </span>
        <span className="border border-dblue px-4 md:px-6 py-2 rounded-md text-center">
          Python
        </span>
      </div>
    );
  };

  return (
    <section className="flex justify-center align-center pt-5 pb-8">
      <div className="w-11/12 mx-auto">
        <div>
          <div>
            <h1 className="text-4xl text-dblue font-semibold mb-4">
              My Resume
            </h1>
            <p className="mb-8">Add and Update your Resume</p>
          </div>
          {/* update profile image section */}

          <section>
            <UpdateProfile />
          </section>

          <section className="mt-8">
            <div className="bg-white border border-dblue rounded-xl px-6 py-4">
              <div>
                <p className="text-dblue font-semibold text-xl">Added Resume</p>
                <p>Update your personal experience information</p>
              </div>
              <div className="mt-4">
                <div className="py-1 px-4 border border-dblue rounded-md flex justify-between">
                  <div className="flex gap-4">
                    <span>
                      <img src={Doc} alt="" />
                    </span>
                    <span className="my-auto">
                      <p>Petr_Xander_resume1.pdf</p>
                      <small className="text-dgray">
                        Added 24 August, 2023
                      </small>
                    </span>
                  </div>
                  <div className="flex gap-4 my-auto">
                    <span>
                      <BsEye />
                    </span>
                    <span>
                      <BsThreeDotsVertical />
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <div className="py-1 px-4 border border-dblue rounded-md flex justify-between">
                  <div className="flex gap-4">
                    <span>
                      <img src={Doc} alt="" />
                    </span>
                    <span className="my-auto">
                      <p>Petr_Xander_resume2.pdf</p>
                      <small className="text-dgray">
                        Added 14 August, 2023
                      </small>
                    </span>
                  </div>
                  <div className="flex gap-4 my-auto">
                    <span>
                      <BsEye />
                    </span>
                    <span>
                      <BsThreeDotsVertical />
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-center gap-8">
                <button className="bg-dblue p-2 text-white rounded-md text-xs md:text-sm">
                  Upload new picture
                </button>
                <button className="bg-black p-2 text-white rounded-md text-xs md:text-sm">
                  Remove
                </button>
              </div>
            </div>
          </section>

          <section className="mt-8">
            <div className="bg-white border border-dblue rounded-xl px-6 py-4">
              <div>
                <p className="text-dblue font-semibold text-xl">
                  Resume Highlights
                </p>
                <p>
                  Update Qualifications and Skills to match job and employers to
                  find you
                </p>
              </div>

              <div className="mt-8">
                <div className="flex justify-between">
                  <p className="font-semibold">Education</p>
                  <small className="text-dblue font-semibold">
                    Add Education
                  </small>
                </div>
                <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-2">
                  <div className="bg-lgray border border-dblue rounded-md p-4 flex justify-between">
                    <span>
                      <p className="font-semibold text-sm">Bachelor's Degree</p>
                      <small>Computer Engineering</small>
                    </span>
                    <span className="my-auto">
                      <BiEditAlt />
                    </span>
                  </div>
                  <div className="bg-lgray border border-dblue rounded-md p-4 flex justify-between">
                    <span>
                      <p className="font-semibold text-sm">Master's Degree</p>
                      <small>Computer Engineering</small>
                    </span>
                    <span className="my-auto">
                      <BiEditAlt />
                    </span>
                  </div>
                </div>
              </div>
              <hr className="mt-6 text-lgray" />

              <div className="flex justify-between mt-8">
                <p className="font-semibold">Skills</p>
                <small className="text-dblue font-semibold">Add Skills</small>
              </div>
              <Skills />
              <hr className="mt-6 text-lgray" />
              <div className="mt-8">
                <div className="flex justify-between">
                  <p className="font-semibold">Work Experience</p>
                  <small className="text-dblue font-semibold">
                    Add Work Experience
                  </small>
                </div>
                <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-2">
                  <div className="bg-lgray border border-dblue rounded-md p-4 flex justify-between">
                    <span>
                      <p className="font-semibold text-sm">Bachelor's Degree</p>
                      <small>Computer Engineering</small>
                    </span>
                    <span className="my-auto">
                      <BiEditAlt />
                    </span>
                  </div>
                  <div className="bg-lgray border border-dblue rounded-md p-4 flex justify-between">
                    <span>
                      <p className="font-semibold text-sm">Master's Degree</p>
                      <small>Computer Engineering</small>
                    </span>
                    <span className="my-auto">
                      <BiEditAlt />
                    </span>
                  </div>
                </div>
              </div>
              <hr className="mt-6 text-lgray" />

              <div className="mt-8">
                <div className="flex justify-between">
                  <p className="font-semibold">Certifications</p>
                  <small className="text-dblue font-semibold">
                    Add Certifications
                  </small>
                </div>
              </div>
              <hr className="mt-6 text-lgray" />

              <div className="mt-8 mb-8">
                <div className="flex justify-between">
                  <p className="font-semibold">Languages</p>
                  <small className="text-dblue font-semibold">
                    Add Languages
                  </small>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
};

export default MyResume;
