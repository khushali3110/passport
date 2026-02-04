import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import Api from "../Api";

const SignUp = () => {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const addData = async (data) => {
    try {
      const res = await Api.post("/user/signUp", {
        u_email: data.u_email,
        u_mobile: data.u_mobile,
        u_password: data.u_password,
      });

      if (res.data.success) {
        alert("Signup successful");
        reset();
        navigate("/login");
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      alert("Signup failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h3 className="text-center mb-4">Sign Up</h3>

            <form onSubmit={handleSubmit(addData)}>
              <input
                {...register("u_email", { required: true })}
                className="form-control mb-2"
                placeholder="Email"
              />

              <input
                {...register("u_mobile", { required: true })}
                className="form-control mb-2"
                placeholder="Mobile"
              />

              <input
                {...register("u_password", { required: true })}
                type="password"
                className="form-control mb-3"
                placeholder="Password"
              />

              <button className="btn btn-primary w-100">
                Sign Up
              </button>
            </form>

            <p className="text-center mt-2">
              Already have an account?{" "}
              <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
