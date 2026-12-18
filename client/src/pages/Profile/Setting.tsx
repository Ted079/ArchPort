import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store";
import Button from "../../components/UI/Button";
import {
  removeAvatarFile,
  updateUser,
  UploadAvatarFile,
} from "../../store/user/authSlice";
import Modal from "../../components/UI/Modal";
import AvatarUpload from "../../components/Image/AvatarUpload";
import { useForm } from "react-hook-form";
import {
  updateUserSchema,
  type UpdateUserFormData,
} from "../../../../shared/validators/auth.validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

function Setting() {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState<string | null>(null);

  const handleFileChange = (file: File) => {
    setAvatarError(null);
    setFile(file);

    const previewUrl = URL.createObjectURL(file);
    setPreview(previewUrl);
  };

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleAvatarUpload = async () => {
    if (!file) return;

    const formData = new FormData();

    formData.append("avatar", file);

    try {
      await dispatch(UploadAvatarFile(formData)).unwrap();

      setFile(null);
      setPreview(null);
      setAvatarError(null);
      setIsOpen(false);
    } catch (error) {
      setAvatarError(
        typeof error === "string"
          ? error
          : "Failed to upload avatar. Please try again",
      );
      console.error("Avatar upload failed:");
    }
  };

  const handleRemoveAvatar = async () => {
    try {
      await dispatch(removeAvatarFile()).unwrap();
    } catch (error) {
      console.error("Failed to remove avatar:", error);
    }
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateUserFormData>({
    resolver: zodResolver(updateUserSchema),
  });

  useEffect(() => {
    if (!user) return;

    reset({
      name: user?.name || "",
      email: user?.email || "",
      bio: user?.bio || "",
    });
  }, [user]);

  const onSubmit = async (data: UpdateUserFormData) => {
    try {
      await dispatch(updateUser(data));
      navigate("/");
      //  react-toastify)
    } catch (error) {
      console.error("Updating is failed:", error);
    }
  };

  const [isOpen, setIsOpen] = useState(false);
  const [isRemoveOpen, setIsRemoveOpen] = useState(false);

  return (
    <>
      <section className="">
        <form className="w-full" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="w-full p-6  border border-gray-200 rounded-2xl">
            <h1 className="uppercase text-sm font-bold text-gray-900 ">
              Profile Basics
            </h1>
            <div className="flex-1 h-px bg-gray-200 mt-4 mb-4"></div>

            <div className="container flex   px-4  pb-6 mx-auto gap-4">
              <div className="flex justify-center ">
                <img
                  className="h-20 w-20 sm:w-[5rem] sm:h-[5rem] flex-shrink-0 object-cover rounded-full"
                  src={user?.avatar || "/default-avatar.png"}
                  alt="user"
                />
              </div>
              <div className="flex flex-col  mt-6 ">
                <div className="flex gap-5">
                  <Button
                    children="Upload new photo"
                    size="md"
                    className="font-normal  "
                    onClick={() => {
                      setIsOpen(true);
                    }}
                  />
                  <Button
                    children="Delete"
                    size="md"
                    className="font-normal border-none"
                    variant="secondary"
                    onClick={() => setIsRemoveOpen(true)}
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block mb-3 font-medium  dark:text-gray-200">
                Name
              </label>
              <input
                type="name"
                {...register("name")}
                className={`w-full py-2  px-4  rounded-lg  focus:outline-none border transition-all ${
                  errors.name
                    ? "border-red-500 "
                    : "border-gray-300 focus:border-stone-500 "
                }`}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div className="mt-8">
              <label className="block mb-3 font-medium  dark:text-gray-200">
                Email
              </label>
              <input
                {...register("email")}
                type="email"
                className={`w-full py-2  px-4  rounded-lg  focus:outline-none border transition-all ${
                  errors.email
                    ? "border-red-500 "
                    : "border-gray-300 focus:border-stone-500 "
                }`}
              />
            </div>

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
            <div className="mt-8 ">
              <label className="block mb-2 mb-3 font-medium  dark:text-gray-200">
                Bio
              </label>
              <textarea
                {...register("bio")}
                className={`block w-full py-2  rounded-lg px-4 focus:outline-none focus:ring focus:ring-opacity-40 border transition-all ${
                  errors.bio
                    ? "border-red-500 focus:border-red-400 focus:ring-red-300"
                    : "border-gray-300 focus:border-stone-400 focus:ring-stone-300"
                }`}
                placeholder="Add bio "
                rows={5}
                name="bio"
              />
              {errors.bio && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.bio.message}
                </p>
              )}
            </div>

            <div className="mt-8 sm:mt-10 lg:mt-15 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between">
              <Button
                className="w-full sm:w-auto"
                size="md"
                variant="secondary"
                type="button"
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
              <Button
                className="w-full sm:w-auto"
                size="md"
                variant="primary"
                type="submit"
              >
                Save
              </Button>
            </div>
          </div>
        </form>
      </section>

      <Modal
        isOpen={isOpen}
        title="Add your profile photo"
        onCancel={() => {
          setIsOpen(false);
          setPreview(null);
        }}
        onConfirm={handleAvatarUpload}
        confirmText="Add"
        cancelText="Cancel"
      >
        <AvatarUpload
          displayAvatar={preview || ""}
          onFileChange={handleFileChange}
        />
        {avatarError && (
          <p className="text-red-500 text-sm mt-2">{avatarError}</p>
          //react-toastfy
          //Only images are allowed (jpeg, jpg, png, webp)
        )}
      </Modal>

      <Modal
        isOpen={isRemoveOpen}
        title="Add You Sure"
        onCancel={() => {
          setIsRemoveOpen(false);
        }}
        onConfirm={handleRemoveAvatar}
        confirmText="Delete"
        cancelText="Cancel"
        description="Are you sure you want to remove your profile photo?"
      ></Modal>
    </>
  );
}

export default Setting;
