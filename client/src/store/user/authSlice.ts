import axios from "axios";
import type {
  AuthResponse,
  RegisterDTO,
  IUser,
  LoginDTO,
  IUpdateUser,
  ChangePasswordDTO,
} from "../../../../shared/types/user.types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { BASE_URL } from "../../utils/constants";

export const createUser = createAsyncThunk<
  AuthResponse,
  RegisterDTO,
  {
    rejectValue: string;
  }
>("auth/createUser", async (credentials: RegisterDTO, thunkAPI) => {
  try {
    const response = await axios.post<AuthResponse>(
      "http://localhost:5000/api/auth/register",
      credentials,
    );
    return response.data;
  } catch (error: any) {
    const message = error?.data?.message || "Registration Failed";
    return thunkAPI.rejectWithValue(message);
  }
});

export const loginUser = createAsyncThunk<
  AuthResponse,
  LoginDTO,
  { rejectValue: string }
>("auth/loginUser", async (credentials: LoginDTO, thunkAPI) => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      credentials,
    );
    return response.data;
  } catch (error: any) {
    const message = error?.data?.message || "Login Failed!";
    return thunkAPI.rejectWithValue(message);
  }
});

export const getMe = createAsyncThunk<IUser, void, { rejectValue: string }>(
  "auth/getMe",
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return thunkAPI.rejectWithValue("No token!");
      }

      const res = await axios.get("http://localhost:5000/api/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue("Not authorized!");
    }
  },
);

export const updateUser = createAsyncThunk<
  IUser,
  IUpdateUser,
  { rejectValue: string }
>("auth/updateUser", async (credentials: IUpdateUser, thunkAPI) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      return thunkAPI.rejectWithValue("Not authorized");
    }
    const response = await axios.patch(
      "http://localhost:5000/api/auth/me",
      credentials,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data;
  } catch (error: any) {
    console.log("SERVER ERROR DATA:", error.response?.data);
    const message = error.response?.data?.message || "Server Error";
    return thunkAPI.rejectWithValue(message);
  }
});

interface ChangePasswordResponse {
  message: string;
}

export const changePassword = createAsyncThunk<
  ChangePasswordResponse,
  ChangePasswordDTO,
  { rejectValue: string }
>("auth/changePassword", async (credentials, thunkAPI) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      return thunkAPI.rejectWithValue("Not authorized");
    }

    const res = await axios.patch<ChangePasswordResponse>(
      `${BASE_URL}/auth/me/password`,
      credentials,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return res.data;
  } catch (error: any) {
    console.log("SERVER ERROR DATA:", error.response?.data);
    const message =
      error.response?.data?.message || "Failed to change password";
    return thunkAPI.rejectWithValue(message);
  }
});

interface AvatarUploadResoponse {
  message: string;
  avatar: string;
  user: IUser;
}
export const UploadAvatarFile = createAsyncThunk<
  IUser,
  FormData,
  { rejectValue: string }
>("auth/uploadAvatar", async (formData, thunkAPI) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      return thunkAPI.rejectWithValue("Not authorized");
    }
    const res = await axios.post<AvatarUploadResoponse>(
      `${BASE_URL}/auth/avatar`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return res.data.user;
  } catch (error: any) {
    console.log("SERVER ERROR DATA:", error.response?.data);
    const message = error.response?.data?.message || "Server Error";
    return thunkAPI.rejectWithValue(message);
  }
});

export const removeAvatarFile = createAsyncThunk<
  IUser,
  void,
  { rejectValue: string }
>("auth/removeAvatarFile", async (_, thunkAPI) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      return thunkAPI.rejectWithValue("Not authorized");
    }

    const res = await axios.delete(`${BASE_URL}/auth/avatar`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data.user;
  } catch (error: any) {
    console.log("SERVER ERROR DATA:", error.response?.data);
    const message = error.response?.data?.message || "Server Error";
    return thunkAPI.rejectWithValue(message);
  }
});

interface UserState {
  user: IUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  isAvatarUploading: boolean;
  isUpdatingUser: boolean;
  isAvatarRemoving: boolean;
  isChangingPassword:boolean;
}

const initialState: UserState = {
  user: null,
  token: localStorage.getItem("token") || null,
  isAuthenticated: !!localStorage.getItem("token"),
  isLoading: false,
  error: null,

  isAvatarUploading: false,
  isUpdatingUser: false,
  isAvatarRemoving: false,
  isChangingPassword:false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logOut(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(
        createUser.fulfilled,
        (state, action: PayloadAction<AuthResponse>) => {
          state.isLoading = false;
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.isAuthenticated = true;

          localStorage.setItem("token", action.payload.token);
        },
      )
      .addCase(createUser.rejected, (state, { payload }) => {
        state.isLoading = false;
        state.error = payload || "Registration failed";
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(
        loginUser.fulfilled,
        (state, action: PayloadAction<AuthResponse>) => {
          state.isLoading = false;
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.isAuthenticated = true;

          localStorage.setItem("token", action.payload.token);
        },
      )
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Login failed";
      })
      .addCase(getMe.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getMe.fulfilled, (state, action: PayloadAction<IUser>) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(getMe.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Not authorized";
        state.isAuthenticated = false;
      })
      .addCase(updateUser.pending, (state) => {
        state.isLoading = true;
        state.isUpdatingUser = true;
      })
      .addCase(updateUser.fulfilled, (state, action: PayloadAction<IUser>) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to update user";
      })

      .addCase(changePassword.pending, (state) => {
        state.isLoading = true;
        state.isChangingPassword = true;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.isLoading = false;
        state.isChangingPassword = false;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.isLoading = false;
        state.isChangingPassword = false;
        state.error = action.payload || "Failed to update user";
      })

      .addCase(UploadAvatarFile.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(
        UploadAvatarFile.fulfilled,
        (state, action: PayloadAction<IUser>) => {
          state.isAvatarUploading = false;
          state.user = action.payload;
        },
      )
      .addCase(UploadAvatarFile.rejected, (state, action) => {
        state.isUpdatingUser = false;
        state.error = action.payload || "Failed to update user";
      })
      .addCase(removeAvatarFile.pending, (state) => {
        state.isAvatarRemoving = true;
      })
      .addCase(
        removeAvatarFile.fulfilled,
        (state, action: PayloadAction<IUser>) => {
          state.isAvatarRemoving = false;
          state.user = action.payload;
        },
      )
      .addCase(removeAvatarFile.rejected, (state, action) => {
        state.isAvatarRemoving = false;
        state.error = action.payload || "Avatar upload failed";
      });
  },
});

export const { logOut } = userSlice.actions;
export default userSlice.reducer;
