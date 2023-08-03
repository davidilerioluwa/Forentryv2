import React, { useEffect } from "react";
import state from "../../store/state";
import { useSnapshot } from "valtio";
import { BsPlusLg, BsTrash3, BsPencil, BsArrowUp } from "react-icons/bs";
import styles from "./MyResume.module.css";

const MyResume = () => {
  const snap = useSnapshot(state);
  useEffect(() => {
    state.tab = "myResume";
    return () => {
      state.tab = "";
    };
  }, []);
  return (
    <section className="ml-4 mr-6 flex justify-center align-center pt-5 pb-8">
      <div>
        <div>
          <div>
            <h1 className="text-4xl font-semibold mb-4">My Resume!</h1>
            <p className="mb-8">Ready to jump back in?</p>
          </div>

          <form className="card">
            <p className="text-xl font-semibold mb-4">My Profile</p>
            <div className="flex flex-col gap-2">
              <label htmlFor="search-and-listing" className="font-semibold">
                Select your CV
              </label>
              <select
                name=""
                id="searh-and-listing"
                className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray lg:w-3/6"
              >
                <option value="Yes">CV</option>
              </select>

              <div className="mt-8">
                <p className="font-semibold">Description</p>
                <div className="bg-lgray rounded-md p-5 mt-4 text-dgray leading-8">
                  <p>
                    spent several years working lon the sheep on Wall street.
                    Had moderate sucess investing in Yugo's on Wall Street.
                    Managed a small buying and selling Pogo sticks for farmers.
                    Spent several years licensing licorice in West Palm Beach,
                    FL. Developed several new methods for working it banjos in
                    the aftermarket. Spent a weekend importing banjos in West
                    Palm Beach, FL. In this position, the Software Engineer
                    collaborates with Evention's Development team to
                    continuously enhance our
                  </p>
                </div>
              </div>

              <div className="relative mt-10">
                <div className="relative flex justify-between align-center">
                  <h4 className="font-semibold mb-4">Education</h4>
                  <button className="text-dred flex justify-center align-center gap-2">
                    <span className="rounded-full flex justify-center aign-center bg-vlred font-bold w-6 h-6">
                      <BsPlusLg className="m-auto" />
                    </span>
                    <small>Add Education</small>
                  </button>
                </div>
                <div className={styles.resume__block}>
                  <div className={styles.inner}>
                    <span className={`${styles.name} bg-lred text-dred`}>M</span>
                    <div className="flex gap-8">
                      <div>
                        <h3 className="font-semibold">
                          Bachelors in Fine Arts
                        </h3>
                        <span className="text-dred">Modern College</span>
                      </div>
                      <div className="flex gap-6">
                        <span className="rounded-full bg-vlred h-6 px-4 text-dred">
                          2012 - 2014
                        </span>
                        <div>
                          <button className="mr-4 rounded-full bg-vlblue text-dblue h-8 w-8">
                            <BsPencil className="mx-auto" />
                          </button>
                          <button className="mr-4 rounded-full bg-vlblue text-dblue h-8 w-8">
                            <BsTrash3 className="mx-auto" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="text-dgray pt-10">
                      <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Autem necessitatibus labore amet! Harum qui quasi
                        nam praesentium exercitationem unde natus, minima
                        quisquam animi, aperiam, accusantium odit quaerat et?
                        Doloribus, vitae!
                      </p>
                    </div>
                  </div>
                </div>

                <div className={styles.resume__block}>
                  <div>
                    <span className={`${styles.name} bg-lred text-dred`}>H</span>
                    <div className="pl-14 flex gap-8">
                      <div>
                        <h3 className="font-semibold">Computer Science</h3>
                        <span className="text-dred">Havard Unversity</span>
                      </div>
                      <div className="flex gap-8">
                        <span className="rounded-full bg-vlred h-6 px-4 text-dred">
                          2008 - 2012
                        </span>
                        <div>
                          <button className="mr-4 rounded-full bg-vlblue text-dblue h-8 w-8">
                            <BsPencil className="mx-auto" />
                          </button>
                          <button className="mr-4 rounded-full bg-vlblue text-dblue h-8 w-8">
                            <BsTrash3 className="mx-auto" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="pl-14 text-dgray pt-10">
                      <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Autem necessitatibus labore amet! Harum qui quasi
                        nam praesentium exercitationem unde natus, minima
                        quisquam animi, aperiam, accusantium odit quaerat et?
                        Doloribus, vitae!
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative mt-14 work__experience">
                <div className="relative flex justify-between align-center">
                  <h4 className="font-semibold mb-4">Work & Experience</h4>
                  <button className="text-dred flex justify-center align-center gap-2">
                    <span className="rounded-full flex justify-center aign-center bg-vlred font-bold w-6 h-6">
                      <BsPlusLg className="m-auto" />
                    </span>
                    <small>Add Work</small>
                  </button>
                </div>
                <div className={styles.resume__block}>
                  <div className={styles.inner}>
                    <span className={`${styles.name} bg-vlblue text-dblue`}>S</span>
                    <div className="flex gap-8">
                      <div>
                        <h3 className="font-semibold">Product Designer</h3>
                        <span className="text-dblue">Spotify Inc.</span>
                      </div>
                      <div className="flex gap-6">
                        <span className="rounded-full bg-vlblue text-dblue h-6 px-4">
                          2012 - 2014
                        </span>
                        <div>
                          <button className="mr-4 rounded-full bg-vlblue text-dblue h-8 w-8">
                            <BsPencil className="mx-auto" />
                          </button>
                          <button className="mr-4 rounded-full bg-vlblue text-dblue h-8 w-8">
                            <BsTrash3 className="mx-auto" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="text-dgray pt-10">
                      <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Autem necessitatibus labore amet! Harum qui quasi
                        nam praesentium exercitationem unde natus, minima
                        quisquam animi, aperiam, accusantium odit quaerat et?
                        Doloribus, vitae!
                      </p>
                    </div>
                  </div>
                </div>

                <div className={styles.resume__block}>
                  <div>
                    <span className={`${styles.name} bg-vlblue text-dblue`}>D</span>
                    <div className="pl-14 flex gap-8">
                      <div>
                        <h3 className="font-semibold">Sr Ux Engineer</h3>
                        <span className="text-dblue ">Dropbox Inc.</span>
                      </div>
                      <div className="flex gap-8">
                        <span className="rounded-full bg-vlblue text-dblue h-6 px-4">
                          2008 - 2012
                        </span>
                        <div>
                          <button className="mr-4 rounded-full bg-vlblue text-dblue h-8 w-8">
                            <BsPencil className="mx-auto" />
                          </button>
                          <button className="mr-4 rounded-full bg-vlblue text-dblue h-8 w-8">
                            <BsTrash3 className="mx-auto" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="pl-14 text-dgray pt-10">
                      <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Autem necessitatibus labore amet! Harum qui quasi
                        nam praesentium exercitationem unde natus, minima
                        quisquam animi, aperiam, accusantium odit quaerat et?
                        Doloribus, vitae!
                      </p>
                    </div>

                    <div className="hover:border-dgray mt-16 mb-6 border border-lgray border-dashed border-2 w-60 h-40 rounded-md flex flex-col justify-center align-center">
                      <div>
                        <BsArrowUp className="mx-auto text-xl mb-2 text-dgray " />
                      </div>
                      <p className="text-center text-dgray">Add Portfolio</p>
                    </div>
                    <hr className="text-lgray mt-14"/>
                  </div>
                </div>
              </div>

              <div className="relative mt-14 mb-10">
                <div className="relative flex justify-between align-center">
                  <h4 className="font-semibold mb-4">Awards</h4>
                  <button className="text-dred flex justify-center align-center gap-2">
                    <span className="rounded-full flex justify-center aign-center bg-vlred font-bold w-6 h-6">
                      <BsPlusLg className="m-auto" />
                    </span>
                    <small>Adwards</small>
                  </button>
                </div>
                <div className={styles.resume__block}>
                  <div className={styles.inner}>
                    <span className={`${styles.name} bg-vlyellow text-dyellow`}>P</span>
                    <div className="flex gap-8">
                      <div>
                        <h3 className="font-semibold">Perfect Attendance</h3>
                        <span className="text-dyellow">Programs</span>
                      </div>
                      <div className="flex gap-6">
                        <span className="rounded-full bg-vlyellow text-dyellow h-6 px-4">
                          2012 - 2014
                        </span>
                        <div>
                          <button className="mr-4 rounded-full bg-vlblue text-dblue h-8 w-8">
                            <BsPencil className="mx-auto" />
                          </button>
                          <button className="mr-4 rounded-full bg-vlblue text-dblue h-8 w-8">
                            <BsTrash3 className="mx-auto" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="text-dgray pt-10">
                      <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Autem necessitatibus labore amet! Harum qui quasi
                        nam praesentium exercitationem unde natus, minima
                        quisquam animi, aperiam, accusantium odit quaerat et?
                        Doloribus, vitae!
                      </p>
                    </div>
                  </div>
                </div>

                <div className={styles.resume__block}>
                  <div>
                    <span className={`${styles.name} bg-vlyellow text-dyellow`}>T</span>
                    <div className="pl-14 flex gap-8">
                      <div>
                        <h3 className="font-semibold">Top Performer</h3>
                        <span className="text-dyellow">Recognition</span>
                      </div>
                      <div className="flex gap-8">
                        <span className="rounded-full bg-vlyellow text-dyellow h-6 px-4">
                          2008 - 2012
                        </span>
                        <div>
                          <button className="mr-4 rounded-full bg-vlblue text-dblue h-8 w-8">
                            <BsPencil className="mx-auto" />
                          </button>
                          <button className="mr-4 rounded-full bg-vlblue text-dblue h-8 w-8">
                            <BsTrash3 className="mx-auto" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="pl-14 text-dgray pt-10">
                      <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Autem necessitatibus labore amet! Harum qui quasi
                        nam praesentium exercitationem unde natus, minima
                        quisquam animi, aperiam, accusantium odit quaerat et?
                        Doloribus, vitae!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          <div className="relative">
          <div className="flex flex-col gap-2 mt-10">
            <label htmlFor="search-and-listing" className="font-semibold">
                Skills
              </label>
              <select
                name=""
                id="searh-and-listing"
                className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray lg:w-3/6"
              >
                <option value="Yes">Digital Marketing</option>
              </select>
            </div>
            <button
                type="submit"
                className="mb-10 rounded-md bg-dblue text-white p-2 w-40 h-12 mt-8"
              >
                Save
              </button>
          </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default MyResume;
