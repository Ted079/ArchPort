import { Route, Routes, useLocation } from "react-router-dom";
import Layout from "../Layouts/Layout";
import { ROUTES } from "../../utils/route";
import Home from "../../pages/Home/Home";
import Login from "../../pages/auth/Login";
import Signup from "../../pages/auth/Signup";
import PrivateRoute from "./PrivateRoute";
import Profile from "../../pages/Profile/Profile";
import Upload from "../../pages/UploadProject/Upload";
import Edit from "../../pages/EditProject/Edit";
import Details from "../../pages/ProjectDetails/Details";
import Setting from "../../pages/Profile/Setting";
import ProjectGallery from "../../pages/ProjectImages/ProjectGallery";
import AllProjects from "../../pages/Projects/AllProjects";
import SearchPage from "../../pages/Search/SearchPage";
import Blogs from "../../pages/Blogs/Blogs";
import ProfileSettingsLayout from "../ProfileSettingsLayout/ProfileSettingsLayout";
import PasswordChange from "../../pages/Profile/PasswordChange";
import AddCompanies from "../../pages/Profile/AddCompanies";

const AppRoutes = () => {
  const location = useLocation();
  const background = location.state?.background;
  return (
    <>
      <Routes location={background || location}>
        <Route element={<PrivateRoute />}>
          <Route path={ROUTES.PROJECT_CREATE} element={<Upload />} />
          <Route path={ROUTES.PROJECT_EDIT} element={<Edit />} />
        </Route>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path={ROUTES.BLOGS} element={<Blogs />} />
          <Route path={ROUTES.PROJECT_DETAILS} element={<Details />} />
          <Route path={ROUTES.PROJECTS} element={<AllProjects />} />
          <Route path={ROUTES.SEARCH} element={<SearchPage />} />

          <Route element={<PrivateRoute />}>
            <Route path={ROUTES.PROFILE} element={<Profile />} />
            <Route  element={<ProfileSettingsLayout />}>
            <Route path={ROUTES.PROFILE_SETTINGS} element={<Setting />} />
            <Route path={ROUTES.PROFILE_SETTING_PASSWORD} element={<PasswordChange />} />
            <Route path={ROUTES.PROFILE_SETTING_ADD_COMPANIES} element={<AddCompanies />} />
            </Route>

          </Route>
        </Route>
        <Route path={ROUTES.PROJECT_IMAGES} element={<ProjectGallery />} />
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.SIGNUP} element={<Signup />} />
      </Routes>

      {/* {background && (
        <Routes>
          <Route path={ROUTES.PROJECT_DETAILS} element={<DetailsModal />} />
          <Route path={ROUTES.PROJECT_IMAGES} element={<ProjectGallery />} />
        </Routes>
      )} */}
    </>
  );
};

export default AppRoutes;
