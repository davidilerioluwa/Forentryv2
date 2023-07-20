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
    <>
      <div>
        <h1>My Profile!</h1>
        <p>Ready to jump back in?</p>
      </div>

      <section>
        <p>My Profile</p>
        <div>
          <div></div>
          <p>Browse Logo</p>
          <p>
            Max file size is 1MB, Minimum dimension: 330x300. And suitable files
            are .jpg & .png
          </p>
        </div>
        <hr />
        <form action="">
          <div>
            <div className="form-control">
              <label htmlFor="name">Full Name</label>
              <input type="text" placeholder="Vera" id="name" />
            </div>
            <div className="form-control">
              <label htmlFor="name">Full Name</label>
              <input type="text" placeholder="Vera" id="name" />
            </div>
            <div className="form-control">
              <label htmlFor="name">Full Name</label>
              <input type="text" placeholder="Vera" id="name" />
            </div>
            <div>
            <label htmlFor="name">Full Name</label>
              <input type="text" placeholder="Vera" id="name" />
            </div>
            <div><label htmlFor="name">Full Name</label>
              <input type="text" placeholder="Vera" id="name" /></div>
            <div>
            <label htmlFor="name">Full Name</label>
              <input type="text" placeholder="Vera" id="name"/>
            </div>
          </div>
        </form>
      </section>
    </>
  );
};

export default MyProfile;
