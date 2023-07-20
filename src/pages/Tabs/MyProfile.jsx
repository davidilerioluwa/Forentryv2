import React, { useEffect } from "react";
import state from "../../store/state";
import { useSnapshot } from "valtio";

const MyProfile = () => {
  const snap = useSnapshot(state);
  useEffect(() => {
    state.tab = "myProfile";
    return () => {
      state.tab = "";
    };
  }, []);
  return (
    <section className="ml-4 mr-6 flex justify-center align-center pt-5">
    <div>
    <div>
        <h1 className="text-4xl font-semibold mb-4">My Profile!</h1>
        <p className="mb-8">Ready to jump back in?</p>
      </div>

      <section className="card">
        <p className="text-xl font-semibold mb-4">My Profile</p>
        <div className="flex gap-4">
          <div className="border">
          <div></div>
          <p>Browse Logo</p>
          </div>
          <p>
            Max file size is 1MB, Minimum dimension: 330x300. And suitable files
            are .jpg & .png
          </p>
        </div>
        <hr />
        <form action="">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="name">Full Name</label>
              <input type="text" placeholder="Vera" id="name" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="job-title">Job Tittle</label>
              <input type="text" placeholder="UI Designer" id="job-title" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="contact">Phone</label>
              <input type="text" placeholder="0 123 456 7890" id="contact" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                placeholder="creativelayers@gmail.com"
                id="email"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="website"></label>
              <input type="text" placeholder="www.vera.com" id="website" />
            </div>
            <div className="flex">
              <div className="flex flex-col gap-2">
                <label htmlFor="current-salary">Current Salary($)</label>
                <input type="text" placeholder="40-70k" id="current-salary" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="expected-salary">Expected Salary($)</label>
                <input
                  type="text"
                  placeholder="40 - 70k"
                  id="expected-salary"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="experience">Experience</label>
              <input type="text" placeholder="5 - 10 Years" id="experience" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="age">Age</label>
              <input type="text" placeholder="2 -27 Years" id="age" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="educational-levels">Educational Levels</label>
              <input
                type="text"
                placeholder="Certificate"
                id="educational-levels"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="languages">Languages</label>
              <input
                type="text"
                placeholder="English, Turkish"
                id="languages"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="categories">Categories($)</label>
              <select name="" id="categories">
                <option value="">Digital & Creative</option>
                <option value="">Software Engineering</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="search-and-listing">
                Allow in Searh & Listing
              </label>
              <select name="" id="searh-and-listing">
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>
          <div>
            <p>Description</p>
            <div>
              <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Autem
                commodi praesentium ipsa alias, itaque quos consectetur maxime
                quo officiis veniam recusandae fugiat molestiae doloremque quae
                laudantium ut voluptates eligendi nemo.
              </p>
            </div>
          </div>
        </form>
      </section>
    </div>
    </section>
  );
};

export default MyProfile;
