import React, { useState } from "react";

const useForm = (initialState) => {
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState({});
  const [showPass, setShowPass] = useState(false);



  const handelChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  return {
    formData,
    setFormData,
    error,
    setError,
    showPass,
    setShowPass,
    handelChange,
  };
};

export default useForm;
