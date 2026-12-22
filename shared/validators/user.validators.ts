import { z } from "zod";

export const updateUserSchema = z.object({
  name: z.string().trim().min(4).max(20, "Name  is too short"),
  email: z.email("Invalied email"),
  bio: z.string().max(500, "Bio is too long"),
});

export type UpdateUserFormData = z.infer<typeof updateUserSchema>;
export type UpdateUserError = z.ZodError<UpdateUserFormData>;

//----------
export const updateUserPasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export type UpdateUserPassword = z.infer<typeof updateUserPasswordSchema>;
export type UpdateUserPasswordError = z.ZodError<UpdateUserPassword>;
