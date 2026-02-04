import React from "react";
import { useForm } from "react-hook-form";
import Api from "../Api";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const Add = async (data) => {
    try {
      const res = await Api.post("/user/login", {
        u_email: data.u_email,
        u_password: data.u_password,
      });

      if (res.data.success) {
        alert("Login successful");
        navigate("/");
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      alert("Login failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h3 className="text-center mb-4">Login</h3>

            <form onSubmit={handleSubmit(Add)}>
              <input
                {...register("u_email", { required: true })}
                className="form-control mb-3"
                placeholder="Enter email"
              />

              <input
                {...register("u_password", { required: true })}
                type="password"
                className="form-control mb-3"
                placeholder="Enter password"
              />

              <button className="btn btn-success w-100">
                Login
              </button>
            </form>

            <p className="text-center mt-2">
              Don’t have an account?{" "}
              <Link to="/signup">Signup</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
