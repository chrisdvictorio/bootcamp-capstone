import React from "react";

const RegisterPage = () => {
  return (
    <section id="register-page" className="bg-red-50">
      <div>
        <img />
      </div>
      <div>
        <h2></h2>
        <form>
          <div>
            <label htmlFor="username">Username</label>
            <input type="text" placeholder="Enter usernam"/>
          </div>
          <div>
            <label>Password</label>
            <input />
          </div>
          <div>
            <label>Email</label>
            <input />
          </div>
          <div>
            <label>Contact Number</label>
            <input />
          </div>
        </form>
      </div>
    </section>
  );
};

export default RegisterPage;
