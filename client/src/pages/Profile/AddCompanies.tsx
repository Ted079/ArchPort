import React from "react";
import { useForm } from "react-hook-form";
import {
  updateUserPasswordSchema,
  type UpdateUserPassword,
} from "../../../../shared/validators/user.validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppDispatch } from "../../store";

const AddCompanies = () => {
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
      // await dispatch()
    } catch (error: any) {
      console.error("Updating newPassword is failed:", error);
    }
  };
  //можно сделать отдельный переиспользуемый компонент
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="mb-10">
        <label className="block mb-3 font-medium ">Company Name</label>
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

        {/* <p className="text-gray-400 text-sm mt-3 font-light">
          Minimum 6 characters
        </p> */}
        {errors.newPassword && (
          <p className="text-red-500 text-sm mt-1">{errors.newPassword.message}</p>
        )}
      </div>
      <div>
        <label className="block mb-3 font-medium ">Company Url</label>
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

        {/* <p className="text-gray-400 text-sm mt-3 font-light">
          Minimum 6 characters
        </p> */}
        {errors.newPassword && (
          <p className="text-red-500 text-sm mt-1">{errors.newPassword.message}</p>
        )}
      </div>
    </form>
  );
};

export default AddCompanies;
