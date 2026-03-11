import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../Services/authService";
import { toast } from "react-toastify";
import useForm from "../../hook/useForm";
import { useDispatch } from "react-redux";

const Login = () => {
  const { formData, error, setError, showPass, setShowPass, handelChange } = useForm({
    email: "",
    password: ""
  });
    const dispatch = useDispatch();
  const navigate = useNavigate();

  const validation = () => {
    let newError = {};
    if (!formData.email.trim()) {
      newError.email = "Email is Required";
    }
    if (!formData.password) {
      newError.password = "Password is Required";
    } else if (formData.password.length < 8) {
      newError.password = "Password must be at least 8 characters";
    }
    setError(newError);
    return Object.keys(newError).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validation()) return;
    try {
      const result = await dispatch(loginUser(formData));
      console.log(result);
      if (result.type === loginUser.fulfilled.type) {
        toast.success("Login successful");
        navigate('/patient');
      } else if (result.type === loginUser.rejected.type) {
        toast.error(result.payload || "Login failed");
      }       
    } catch (error) {
      toast.error(error.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-blue-100 to-blue-200 p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8">
        <h1 className="text-3xl font-bold mb-2 text-center">Sign in</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Username</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handelChange}
              placeholder="Enter username"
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
                name="password"
                value={formData.password}
                onChange={handelChange}
                placeholder="Enter password"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none pr-10"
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
              <p className="text-red-500 px-2 text-xs mt-1">{error.password}</p>
            )}
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>
            <span className="text-blue-600 cursor-pointer hover:underline">
              Forgot Password?
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition cursor-pointer"
          >
            Login
          </button>
        </form>
        <p className="text-center py-2">
          Don't have an account? <Link to="register" className="text-blue-500" >Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
