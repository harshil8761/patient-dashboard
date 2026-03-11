import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../Services/authService";
import { toast } from "react-toastify";
import useForm from "../../hook/useForm";
import { useDispatch } from "react-redux";

const Register = () => {
  const { formData, error, setError, showPass, setShowPass, handelChange } =
    useForm({
      name: "",
      email: "",
      password: "",
    });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validation = () => {
    let newError = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.name.trim()) {
      newError.name = "Name is Required";
    }

    if (!formData.email) {
      newError.email = "Email is Required";
    } else if (!emailPattern.test(formData.email)) {
      newError.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newError.password = "Password is Required";
    } else if (formData.password.length < 8) {
      newError.password = "Password must be at least 8 characters";
    }

    setError(newError);
    return Object.keys(newError).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validation()) return;
    try {
      const result = await dispatch(registerUser(formData));
      if (result.type === registerUser.fulfilled.type) {
        toast.success("Register successful");
        navigate("/");
      } else if (result.type === registerUser.rejected.type) {
        toast.error(result.payload || "Registration failed");
      }
    } catch (err) {
      toast.error(err.message || "Registration failed");
    }
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-blue-100 to-blue-200 p-4">
        <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8">
          <h1 className="text-3xl font-bold mb-2 text-center">
            Create account
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Username</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handelChange}
                placeholder="Enter username"
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              />
              {error.name && (
                <p className="text-red-500 px-2 text-xs mt-1">{error.name}</p>
              )}
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handelChange}
                placeholder="Enter Email"
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              />
              {error.email && (
                <p className="text-red-500 px-2 text-xs mt-1">{error.email}</p>
              )}
            </div>
            <div>
              <label className="text-sm font-medium">Password</label>
              <div className="relative mt-1">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Enter password"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none pr-10"
                  name="password"
                  value={formData.password}
                  onChange={handelChange}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
                >
                  {showPass ? <FaEye /> : <FaEyeSlash />}
                </button>
              </div>
              {error.password && (
                <p className="text-red-500 px-2 text-xs mt-1">
                  {error.password}
                </p>
              )}
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition cursor-pointer"
            >
              Create account
            </button>
          </form>
          <p className="text-center py-2">
            Already have an account?
            <Link to="/" className="text-blue-500">
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;
