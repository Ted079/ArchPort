import React from "react";
import { useForm } from "react-hook-form";

const PasswordChange = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({});
  return (
    <div>
      <label className="block mb-3 font-medium  dark:text-gray-200">Password</label>
      <input
        type="name"
        {...register("name")}
        className={` w-2xl py-3  px-4  rounded-xl  focus:outline-none border transition-all 
            ${
              errors.name
                ? "border-red-500 "
                : "border-gray-300 focus:border-stone-500 "
            }`}
      />

      <p className="text-gray-400 text-sm mt-3 font-light">
        Minimum 6 characters
      </p>
      {/* {errors.name && (
        <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
      )} */}
    </div>
  );
};

export default PasswordChange;
