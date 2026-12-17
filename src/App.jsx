import { lazy, Suspense, useEffect, useState } from "react";

import { useDispatch } from "react-redux";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Loading from "./components/Loading/Loading";
import AppErrorBoundary from "./components/AppErrorBoundary/AppErrorBoundary";
import { finishInitializing } from "./features/user/userSlice";

// Lazy-load ToastContainer and its CSS - not needed until first toast.
const LazyToastContainer = lazy(() =>
  import("react-toastify").then((mod) => {
    // Import CSS only when ToastContainer is loaded
    import("react-toastify/dist/ReactToastify.css");
    return { default: mod.ToastContainer };
  }),
);

// Routing primitives stay eager — they gate every route and are tiny.
import RoleRedirect from "./components/RoleRedirect/RoleRedirect";
import ProtectedRoute from "./Pages/ProtectedRoute/ProtectedRoute";

// Route pages are code-split so each area loads on demand, keeping the
// initial bundle small. React.lazy + Suspense handles the loading fallback.
const ErrorPage = lazy(() => import("./Pages/ErrorPage/ErrorPage"));
const ForgotPassword = lazy(
  () => import("./Pages/ForgotPassword/ForgotPassword"),
);
const RegisterPage = lazy(() => import("./Pages/RegisterPage/RegisterPage"));
const ResetPassword = lazy(() => import("./Pages/ResetPassword/ResetPassword"));
const BrowseJobs = lazy(() => import("./Pages/BrowseJobs/BrowseJobs"));
const JobDetail = lazy(() => import("./Pages/JobDetail/JobDetail"));
const CandidateDashboard = lazy(
  () => import("./Pages/Candidate/CandidateDashboard/CandidateDashboard"),
);
const CandidateLayout = lazy(
  () => import("./Pages/Candidate/CandidateLayout/CandidateLayout"),
);
const CandidateProfile = lazy(
  () => import("./Pages/Candidate/CandidateProfile/CandidateProfile"),
);
const MyApplications = lazy(
  () => import("./Pages/Candidate/MyApplications/MyApplications"),
);
const SavedJobs = lazy(() => import("./Pages/Candidate/SavedJobs/SavedJobs"));
const EditJob = lazy(() => import("./Pages/Employer/EditJob/EditJob"));
const EmployerDashboard = lazy(
  () => import("./Pages/Employer/EmployerDashboard/EmployerDashboard"),
);
const EmployerLayout = lazy(
  () => import("./Pages/Employer/EmployerLayout/EmployerLayout"),
);
const EmployerProfile = lazy(
  () => import("./Pages/Employer/EmployerProfile/EmployerProfile"),
);
const PostJob = lazy(() => import("./Pages/Employer/PostJob/PostJob"));
const ViewApplicants = lazy(
  () => import("./Pages/Employer/ViewApplicants/ViewApplicants"),
);

function App() {
  const dispatch = useDispatch();
  const [authListenerFailed, setAuthListenerFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let subscription;

    import("./utils/authListener")
      .then(async ({ setupAuthListener }) => {
        const nextSubscription = await setupAuthListener();
        if (cancelled) {
          nextSubscription.unsubscribe();
          return;
        }
        subscription = nextSubscription;
      })
      .catch((error) => {
        if (cancelled) return;
        console.error("Failed to initialize the auth listener:", error);
        dispatch(finishInitializing());
        setAuthListenerFailed(true);
      });

    return () => {
      cancelled = true;
      subscription?.unsubscribe();
    };
  }, [dispatch]);

  return (
    <>
      <Suspense fallback={null}>
        <LazyToastContainer />
      </Suspense>
      {authListenerFailed && (
        <div className="app-error-notice" role="alert">
          <p>We couldn’t initialize your secure session.</p>
          <button type="button" onClick={() => window.location.reload()}>
            Reload the app
          </button>
        </div>
      )}
      <BrowserRouter>
        <AppErrorBoundary>
          <Suspense fallback={<Loading center />}>
            <Routes>
              {/* Public Routes */}
              {/* Legacy path — the landing page now lives at "/" */}
              <Route path="/landing" element={<Navigate to="/" replace />} />
              <Route path="/jobs" element={<BrowseJobs />} />
              <Route path="/jobs/:jobId" element={<JobDetail />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Candidate Routes */}
              <Route
                path="/candidate"
                element={
                  <ProtectedRoute allowedRoles={["candidate"]}>
                    <CandidateLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<CandidateDashboard />} />
                <Route path="applications" element={<MyApplications />} />
                <Route path="saved" element={<SavedJobs />} />
                <Route path="profile" element={<CandidateProfile />} />
              </Route>

              {/* Employer Routes */}
              <Route
                path="/employer"
                element={
                  <ProtectedRoute allowedRoles={["employer"]}>
                    <EmployerLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<EmployerDashboard />} />
                <Route path="post-job" element={<PostJob />} />
                <Route path="edit-job/:id" element={<EditJob />} />
                <Route
                  path="jobs/:id/applicants"
                  element={<ViewApplicants />}
                />
                <Route path="profile" element={<EmployerProfile />} />
              </Route>

              {/* Root path - Role-based redirect */}
              <Route path="/" element={<RoleRedirect />} />

              {/* 404 Error Page */}
              <Route path="*" element={<ErrorPage />} />
            </Routes>
          </Suspense>
        </AppErrorBoundary>
      </BrowserRouter>
    </>
  );
}

export default App;
