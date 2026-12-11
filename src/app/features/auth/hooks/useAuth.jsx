import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { loginEmployee } from "../state/auth/authActions";

export let useAuth = () => {
  let dispatch = useDispatch();

  let navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      agree: false,
    },
  });

  const onRegisterSubmit = async (data) => {
    console.log("Registration Data:", data);

    // Connect your registration API here

    navigate("/");
  };

  const onLoginSubmit = async (data) => {
    dispatch(loginEmployee(data));
    // Connect your login API here
  };

  const password = watch("password");

  const getPasswordStrength = (password = "") => {
    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    return strength;
  };

  const strength = getPasswordStrength(password);

  const strengthText = [
    "Enter your password",
    "Weak password",
    "Fair password",
    "Good password",
    "Strong password",
  ];

  return {
    register,
    handleSubmit,
    watch,
    errors,
    isSubmitting,
    onRegisterSubmit,
    onLoginSubmit,
    password,
    strength,
    strengthText,
    navigate,
  };
};
