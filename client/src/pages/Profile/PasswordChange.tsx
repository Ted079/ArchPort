import React from "react";
import { useForm } from "react-hook-form";
import {
  updateUserPasswordSchema,
  type UpdateUserPassword,
} from "../../../../shared/validators/user.validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppDispatch } from "../../store";
import Button from "../../components/UI/Button";
import { changePassword } from "../../store/user/authSlice";

const PasswordChange = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateUserPassword>({
    resolver: zodResolver(updateUserPasswordSchema),
  });

  const dispatch = useAppDispatch();

  const onSubmit = async (data: UpdateUserPassword) => {
    try {
      await dispatch(changePassword(data));
    } catch (error: any) {
      console.error("Updating password is failed:", error);
      alert(error)
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="mb-8">
        <label className="block mb-3 font-medium ">Current Password</label>
        <input
          type="name"
          {...register("currentPassword")}
          className={` w-full  py-3  px-4  rounded-xl  focus:outline-none border transition-all 
            ${
              errors.currentPassword
                ? "border-red-500 "
                : "border-gray-300 focus:border-stone-500 "
            }`}
        />
        
        {errors.currentPassword && (
          <p className="text-red-500 text-sm mt-1">
            {errors.currentPassword.message}
          </p>
        )}
      </div>
      <div>
        <label className="block mb-3 font-medium ">New Password</label>
        <input
          type="name"
          {...register("newPassword")}
          className={` w-full  py-3  px-4  rounded-xl  focus:outline-none border transition-all 
            ${
              errors.newPassword
                ? "border-red-500 "
                : "border-gray-300 focus:border-stone-500 "
            }`}
        />

        <p className="text-gray-400 text-sm mt-3 font-light">
          Minimum 6 characters
        </p>
        {errors.newPassword && (
          <p className="text-red-500 text-sm mt-1">
            {errors.newPassword.message}
          </p>
        )}
      </div>
      <div className="mt-8 sm:mt-10 lg:mt-15 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between">
        <Button
          className="w-full sm:w-auto"
          size="md"
          variant="primary"
          type="submit"
        >
          Change
        </Button>
      </div>
    </form>
  );
};

export default PasswordChange;
