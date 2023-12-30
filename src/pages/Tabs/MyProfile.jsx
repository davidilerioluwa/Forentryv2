import React, { useEffect, useState } from "react";
import profileImage from "../../assets/profileImage.svg";
import UpdateProfile from "../../components/UpdateProfile";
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

  const [nameValue, setNameValue] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [nameErrorMessage, setNameErrorMessage] = useState("");
  const [emailErrorMessage, setEmailErrorMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (nameValue.trim() === "") {
      setNameErrorMessage("Please enter your full name!");
    } else {
      setNameErrorMessage("");
    }

    if (emailValue.trim() === "") {
      setEmailErrorMessage("Please enter your email address");
    } else {
      setEmailErrorMessage("");
    }
  };

  const handleSocialSubmit = (e) => {
    e.preventDefault();
    // Add your social network saving logic here
  };

  const handleNameChange = (e) => {
    setNameValue(e.target.value);
    if (e.target.value.trim() !== "") {
      setNameErrorMessage("");
    }
  };

  const handleEmailChange = (e) => {
    setEmailValue(e.target.value);
    if (e.target.value.trim() !== "") {
      setEmailErrorMessage("");
    }
  };

  return (
    <section className="flex justify-center align-center pt-5">
      <div className="w-11/12 mx-auto">
        <form>
          <div>
            <div>
              <h1 className="text-4xl text-dblue font-semibold mb-4">
                My Profile!
              </h1>
              <p className="mb-8">Update your Profile</p>
            </div>

            {/* update profile section */}
            <section>
              <UpdateProfile />
            </section>
          </div>

          <section className="mt-8">
            <div className="bg-white border border-dblue rounded-xl px-6 py-4">
              <div>
                <p className="text-dblue font-semibold text-xl">
                  Personal Information
                </p>
                <p>Update your personal experience information</p>
              </div>
              <div className="mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-semibold">
                      First Name
                    </label>
                    <input
                      type="text"
                      placeholder="Petr"
                      id="name"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2"
                      aria-label="full-name"
                      autoComplete="off"
                      onChange={handleNameChange}
                      maxLength="100"
                      value={nameValue}
                    />
                    {nameErrorMessage && (
                      <small className="text-red">{nameErrorMessage}</small>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-semibold">
                      Second Name
                    </label>
                    <input
                      type="text"
                      placeholder="Adeleke"
                      id="name"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2"
                      aria-label="full-name"
                      autoComplete="off"
                      onChange={handleNameChange}
                      maxLength="100"
                      value={nameValue}
                    />
                    {nameErrorMessage && (
                      <small className="text-red">{nameErrorMessage}</small>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="creativelayers@gmail.com"
                      id="email"
                      value={emailValue}
                      onChange={handleEmailChange}
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2"
                    />
                    {emailErrorMessage && (
                      <small className="text-red">{emailErrorMessage}</small>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact" className="font-semibold">
                      Phone
                    </label>
                    <div className="flex items-center  border border-lgray  rounded-md">
                      <label className="bg-lgray p-3">+234</label>
                      <input
                        type="text"
                        placeholder="8029383838"
                        id="contact"
                        className="p-3 focus:outline-dblue focus:bg-transparent w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* profession information */}
          <section className="mt-8">
            <div className="bg-white border border-dblue rounded-xl px-6 py-4">
              <div>
                <p className="text-dblue font-semibold text-xl">
                  Profession Information
                </p>
                <p>Update your professional experience information</p>
              </div>
              <div className="mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="job-title" className="font-semibold">
                      Job Tittle
                    </label>
                    <input
                      type="text"
                      placeholder="Backend Developer"
                      id="job-title"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="experience" className="font-semibold">
                      Experience
                    </label>
                    <input
                      type="number"
                      placeholder="2"
                      id="experience"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="job-type" className="font-semibold">
                      Job Type
                    </label>
                    <select
                      name="jpb-type"
                      id="job-type"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2"
                    >
                      <option value="Remote">Remote</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="On-site">On-site</option>
                    </select>
                    <small>you can select more than one option</small>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="website" className="font-semibold">
                      Website
                    </label>
                    <input
                      type="text"
                      placeholder="www.vera.com"
                      id="website"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="educational-levels"
                      className="font-semibold"
                    >
                      Educational Level
                    </label>
                    <select
                      name="educational-level"
                      id="educational-level"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2"
                    >
                      <option value="High School Diploma or Equivalent">
                        High School Diploma or Equivalent
                      </option>
                      <option value="Associate's Degree">
                        Associate's Degree
                      </option>
                      <option value="Bachelor's Degree">
                        Bachelor's Degree
                      </option>
                      <option value="Master's Degree">Master's Degree</option>
                      <option value="Doctoral Degree">Doctoral Degree</option>
                      <option value="Professional Certification or License">
                        Professional Certification or License
                      </option>
                      <option value="Vocational or Trade School Certificate">
                        Vocational or Trade School Certificate
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="course-of-study" className="font-semibold">
                      Course of Study
                    </label>
                    <input
                      type="text"
                      placeholder="Physical Science"
                      id="course-of-study"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="current-salary" className="font-semibold">
                      Current Salary($)
                    </label>
                    <div className="flex items-center border border-lgray rounded-md">
                      <span className="bg-lgray p-3">$</span>
                      <input
                        type="text"
                        placeholder="200"
                        id="current-salary"
                        className="focus:outline-dblue focus:bg-transparent p-3"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="expected-salary" className="font-semibold">
                      Expected Salary($)
                    </label>
                    <div className="flex items-center border border-lgray rounded-md">
                      <span className="bg-lgray p-3">$</span>
                      <input
                        type="text"
                        placeholder="200"
                        id="expected-salary"
                        className="focus:outline-dblue focus:bg-transparent p-3"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="languages" className="font-semibold">
                      Languages
                    </label>
                    <input
                      type="text"
                      placeholder="English, Turkish"
                      id="languages"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="search-and-listing"
                      className="font-semibold"
                    >
                      Profile Visibily
                    </label>
                    <select
                      name=""
                      id="searh-and-listing"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                    <small>show profile in search</small>
                  </div>
                </div>

                <div className="mt-8">
                  <p className="font-semibold">Professional summary</p>
                  <div className="border border-lgray rounded-md p-5 mt-4 text-dgray h-40">
                    <p className="leading-8">
                      Describe yourself briefly (e.g. what interets your about
                      your Job)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* contact information section starts here */}
          <section className="mt-8">
            <div className="bg-white border border-dblue rounded-xl px-6 py-4">
              <div>
                <p className="text-dblue font-semibold text-xl">
                  Contact Information
                </p>
                <p>Update your contact information</p>
              </div>

              <div className="mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="address" className="font-semibold">
                      Home Address
                    </label>
                    <input
                      type="text"
                      placeholder="329 Queensberry Street"
                      id="address"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="apartment" className="font-semibold">
                      Apartment Number
                    </label>
                    <input
                      type="text"
                      placeholder="Suite 2B"
                      id="apartment"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="street" className="font-semibold">
                      Groove Street
                    </label>
                    <input
                      type="text"
                      placeholder="329 Queensberry Street"
                      id="street"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="zip-code" className="font-semibold">
                      Zip Code
                    </label>
                    <div className="flex items-center border border-lgray rounded-md">
                      <span className="bg-lgray p-3">CA</span>
                      <input
                        type="text"
                        placeholder="500782"
                        id="zip-code"
                        className="focus:outline-dblue focus:bg-transparent p-3 text-dgray"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="city" className="font-semibold">
                      State
                    </label>
                    <select
                      name="city"
                      id="city"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    >
                      <option value="">Melbourne</option>
                      <option value="">Lagos</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="country" className="font-semibold">
                      Country
                    </label>
                    <select
                      name=""
                      id="country"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    >
                      <option value="">Australia</option>
                      <option value="">Nigeria</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* contact information section ends here */}

          {/* social network section starts here */}
          <section className="mt-8">
            <div className="bg-white border border-dblue rounded-xl px-6 py-4">
              <div>
                <p className="text-dblue font-semibold text-xl">
                  Profession Information
                </p>
                <p>Update your professional experience information</p>
              </div>

              <div className="mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="linkedin" className="font-semibold">
                      Linkedin
                    </label>
                    <input
                      type="text"
                      placeholder="https://www.linkedin.com/creativeslayerofficial"
                      id="linkedin"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="twitter" className="font-semibold">
                      Twitter
                    </label>
                    <input
                      type="text"
                      placeholder="https://twitter.com/creativeslayer123"
                      id="twitter"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="facebook" className="font-semibold">
                      Github
                    </label>
                    <input
                      type="text"
                      placeholder=" https://www.github.com/creativeslayerofficial"
                      id="facebook"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="instagram" className="font-semibold">
                      Instagram
                    </label>
                    <input
                      type="text"
                      placeholder="https://www.instagram.com/creativeslayer_official"
                      id="instagram"
                      className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* social network section ends here */}
          <div className="flex justify-between gap-2 mb-8">
            <button
              type="submit"
              className="rounded-md bg-dblue text-white p-2 w-40 h-12 mt-8"
            >
              Save
            </button>
            <button
              type="submit"
              className="rounded-md border border-dblue text-black p-2 w-40 h-12 mt-8"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default MyProfile;
