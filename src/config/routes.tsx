import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import StudentAuthView from "../auth/student_auth/view/student_auth.view";
import DashboardLayout from "../general/dashboard_layout/layout";
import RoleBasedOutlet from "../general/dashboard_layout/role_based_outlet";
import StudentNewsView from "../portals/student_portal/modules/dashboard/view/student_news.view";
import AcademicCalenderView from "../portals/student_portal/modules/academic_calender/view/academic_calender.view";
import StudentForgotPassword from "../auth/student_auth/components/forgot_password";
import StudentVerifyCode from "../auth/student_auth/components/verify_code";
import StudentResetPassword from "../auth/student_auth/components/reset_password";

export default function appRouter(): RouteObject[] {
  return [
    // Student Auth Routes
    {
      path: "/student/portal/login",
      element: <StudentAuthView />,
    },
    {
      path: "/student/portal/forgot-password",
      element: <StudentForgotPassword />,
    },
    {
      path: "/student/portal/verify-code",
      element: <StudentVerifyCode />,
    },
    {
      path: "/student/portal/reset-password",
      element: <StudentResetPassword />,
    },

    // Root redirect to student login
    {
      path: "/",
      element: <Navigate to="/student/portal/login" replace />,
    },
    // {
    //     path: "/student-handbook",
    //     element: <StudentHandbook />,
    // },

    //  Dashboard Routes (student-only)
    {
      path: "/dashboard",
      element: <DashboardLayout />,
      children: [
        {
          element: <RoleBasedOutlet />,
          children: [
            {
              path: "news",
              element: <StudentNewsView />,
            },
            {
              path: "calendar",
              element: <AcademicCalenderView />,
            },
            // admin-related routes removed
          ],
        },
      ],
    },
  ];
}
