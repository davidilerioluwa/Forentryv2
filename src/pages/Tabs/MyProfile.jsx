import React, { useEffect, useState } from "react";
import { BsArrowUp } from "react-icons/bs";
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
        <div>
          <div>
            <h1 className="text-4xl font-semibold mb-4">My Profile!</h1>
            <p className="mb-8">Ready to jump back in?</p>
          </div>

          {/* profile section starts here */}
          <section className="card">
            <p className="text-xl font-semibold mb-4">My Profile</p>
            <div className="flex gap-4">
              <div className="hover:border-dgray border border-lgray border-dashed border-2 w-60 h-40 rounded-md flex flex-col justify-center align-center">
                <div>
                  <BsArrowUp className="mx-auto text-xl mb-2 text-dgray " />
                </div>
                <p className="text-center text-dgray">Browse Logo</p>
              </div>
              <p className="text-dgray my-auto">
                Max file size is 1MB, Minimum dimension: 330x300. And suitable
                files are .jpg & .png
              </p>
            </div>
            <hr className="text-lgray mt-8" />

            <form className="mt-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-semibold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Vera"
                    id="name"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    aria-label="full-name"
                    autoComplete="off"
                    onChange={handleNameChange}
                    maxLength="100"
                    value={nameValue}
                  />
                  {nameErrorMessage && (
                    <small className="text-red">
                      {nameErrorMessage}
                    </small>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="job-title" className="font-semibold">
                    Job Tittle
                  </label>
                  <input
                    type="text"
                    placeholder="UI Designer"
                    id="job-title"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact" className="font-semibold">
                    Phone
                  </label>
                  <input
                    type="text"
                    placeholder="0 123 456 7890"
                    id="contact"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  />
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
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  />
                   {emailErrorMessage && <small className="text-red">{emailErrorMessage}</small>}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="website" className="font-semibold">
                    Website
                  </label>
                  <input
                    type="text"
                    placeholder="www.vera.com"
                    id="website"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="current-salary" className="font-semibold">
                      Current Salary($)
                    </label>
                    <input
                      type="text"
                      placeholder="40-70k"
                      id="current-salary"
                      className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="expected-salary" className="font-semibold">
                      Expected Salary($)
                    </label>
                    <input
                      type="text"
                      placeholder="40 - 70k"
                      id="expected-salary"
                      className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="experience" className="font-semibold">
                    Experience
                  </label>
                  <input
                    type="text"
                    placeholder="5 - 10 Years"
                    id="experience"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="age" className="font-semibold">
                    Age
                  </label>
                  <input
                    type="text"
                    placeholder="2 -27 Years"
                    id="age"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="educational-levels" className="font-semibold">
                    Educational Levels
                  </label>
                  <input
                    type="text"
                    placeholder="Certificate"
                    id="educational-levels"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="languages" className="font-semibold">
                    Languages
                  </label>
                  <input
                    type="text"
                    placeholder="English, Turkish"
                    id="languages"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="categories" className="font-semibold">
                    Categories($)
                  </label>
                  <select
                    name=""
                    id="categories"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  >
                    <option value="digital">Digital & Creative</option>
                    <option value="software">Software Engineering</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="search-and-listing" className="font-semibold">
                    Allow in Searh & Listing
                  </label>
                  <select
                    name=""
                    id="searh-and-listing"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  >
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </div>
              <div className="mt-8">
                <p className="font-semibold">Description</p>
                <div className="bg-lgray rounded-md p-5 mt-4 text-dgray">
                  <p className="leading-8">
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
              <button
                type="submit"
                className="rounded-md bg-dblue text-white p-2 w-40 h-12 mt-8"
              >
                Save
              </button>
            </form>
          </section>
        </div>
        {/* profile section ends here */}

        {/* social network section starts here */}
        <section className="card mt-8">
          <p className="text-xl font-semibold mb-4">Social Network</p>

          <form action="" className="mt-8" onSubmit={handleSocialSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="facebook" className="font-semibold">
                  Facebook
                </label>
                <input
                  type="text"
                  placeholder=" https://www.facebook.com/creativeslayerofficial"
                  id="facebook"
                  className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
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
                  className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="linkedin" className="font-semibold">
                  Linkedin
                </label>
                <input
                  type="text"
                  placeholder="https://www.facebook.com/creativeslayerofficial"
                  id="linkedin"
                  className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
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
                  className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                />
              </div>
            </div>
            <button
              type="submit"
              className="rounded-md bg-dblue text-white p-2 w-40 h-12 mt-8"
            >
              Save
            </button>
          </form>
        </section>
        {/* social network section ends here */}

        {/* contact information section starts here */}
        <section className="card mt-8 mb-8">
          <p className="text-xl font-semibold mb-4">Contact Information</p>

          <form action="" className="mt-8">
            <div className="grid grid-cols-1 gap-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="country" className="font-semibold">
                    Country
                  </label>
                  <select
                    name=""
                    id="country"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  >
                    <option value="">Australia</option>
                    <option value="">Nigeria</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="city" className="font-semibold">
                    City
                  </label>
                  <select
                    name=""
                    id="city"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  >
                    <option value="">Melbourne</option>
                    <option value="">Lagos</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="address" className="font-semibold">
                  Complete Address
                </label>
                <input
                  type="text"
                  placeholder="329 Queensberry Street, North Melbourne VIC 3051, Australia."
                  id="address"
                  className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="map-address" className="font-semibold">
                    Find on Map
                  </label>
                  <input
                    type="text"
                    placeholder="329 Queensberry Street, North Melbourne VIC 3051, Australia."
                    id="map-address"
                    className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="map-latitude" className="font-semibold">
                      Latitude
                    </label>
                    <input
                      type="text"
                      placeholder="Melbourne"
                      id="map-latitude"
                      className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="map-longitude" className="font-semibold">
                      Latitude
                    </label>
                    <input
                      type="text"
                      placeholder="Melbourne"
                      id="map-longitude"
                      className="bg-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                    />
                  </div>
                </div>
              </div>
              <div>
                <input
                  type="search"
                  className="rounded-md bg-lgray text-dgray focus:outline-dblue focus:bg-transparent p-2 placeholder:text-dblue"
                  placeholder="Search Location"
                />
              </div>
            </div>
          </form>
        </section>
        {/* contact information section ends here */}
      </div>
    </section>
  );
};

export default MyProfile;
