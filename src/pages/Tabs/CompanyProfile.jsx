import React, { useEffect, useState } from "react";
import CompanyLogo from "../../assets/CompanyLogo.svg";
import { IoLayersOutline, IoLocationOutline } from "react-icons/io5";
import state from "../../store/state";
import { useSnapshot } from "valtio";

const CompanyProfile = () => {
  const snap = useSnapshot(state);
  useEffect(() => {
    state.tab = "CompanyProfile";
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
            <h1 className="text-4xl text-dblue font-semibold mb-4">
              Company Profile!
            </h1>
            <p className="mb-8">Update Company Profile</p>
          </div>

          {/* update profile section */}
          <section>
            <div className="bg-white border border-dblue rounded-xl px-6 py-4 flex justify-between xxs:flex-col sm:flex-row xxs:gap-4 sm:gap-0">
              <div className="flex gap-8">
                <img src={CompanyLogo} alt="company logo" width="60" />
                <div>
                  <p className="text-dblue font-semibold mb-4">
                    Dyson Outsourcing Limited
                  </p>
                  <span className="flex">
                    <span>
                      <IoLayersOutline />
                    </span>
                    <p className="text-xs font-semibold">
                      People’s Culture since 2015
                    </p>
                    <div class=" border-l-2 border-black mx-2 hidden md:inline"></div>
                    <span>
                      <IoLocationOutline />
                    </span>
                    <p className="text-xs font-semibold">Los Angeles, USA</p>
                  </span>
                </div>
              </div>
              <div className="my-auto">
                <button className="mr-4 bg-dblue p-2 text-white rounded-md text-xs md:text-sm">
                  Upload new picture
                </button>
                <button className="bg-black p-2 text-white rounded-md text-xs md:text-sm">
                  Remove
                </button>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-8">
          <div className="bg-white border border-dblue rounded-xl px-6 py-4">
            <div>
              <p className="text-dblue font-semibold text-xl">
                Company Information
              </p>
              <p>Update Company information</p>
            </div>
            <form className="mt-8 flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="flex flex-col col-span-12 gap-2">
                <label htmlFor="company-name" className="font-semibold">
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="Dyson Outsourcing Limited"
                  id="company-name"
                  className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2"
                  aria-label="company-name"
                  autoComplete="off"
                  onChange={handleNameChange}
                  maxLength="100"
                  value={nameValue}
                />
                {nameErrorMessage && (
                  <small className="text-red">{nameErrorMessage}</small>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                  <input
                    type="text"
                    placeholder="0 123 456 7890"
                    id="contact"
                    className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                  <label htmlFor="contact" className="font-semibold">
                    Company Description
                  </label>
                  <div className="border border-lgray rounded-md p-5 mt-4 text-dgray h-40">
                  <p className="leading-8">
                    People's culture since 2015
                  </p>
                </div>
                </div>
            </form>
          </div>
        </section>

      
        {/* contact information section starts here */}
        <section className="mt-8">
          <div className="bg-white border border-dblue rounded-xl px-6 py-4">
            <div>
              <p className="text-dblue font-semibold text-xl">
                Contact Information
              </p>
              <p>Update your company's contact information</p>
            </div>

            <form action="" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="address" className="font-semibold">
                    Company Address
                  </label>
                  <input
                    type="text"
                    placeholder="329 Queensberry Street"
                    id="address"
                    className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="zip-code" className="font-semibold">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    placeholder="500782"
                    id="zip-code"
                    className="border border-lgray h-12 rounded-md focus:outline-dblue focus:bg-transparent p-2 text-dgray"
                  />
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
            </form>
          </div>
        </section>
        {/* contact information section ends here */}

        {/* social network section starts here */}
        <section className="mt-8 mb-8">
          <div className="bg-white border border-dblue rounded-xl px-6 py-4">
            <div>
              <p className="text-dblue font-semibold text-xl">
               Social Media Information
              </p>
              <p>Update your Company's social media information</p>
            </div>

            <form action="" className="mt-8" onSubmit={handleSocialSubmit}>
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
              <div className="flex justify-between">
                <button
                  type="submit"
                  className="rounded-md bg-dblue text-white p-2 w-40 h-12 mt-8"
                >
                  Save
                </button>
                <button
                  type="submit"
                  className="rounded-md border border-dblue  text-black p-2 w-40 h-12 mt-8"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </section>
        {/* social network section ends here */}
      </div>
    </section>
  );
};

export default CompanyProfile;
