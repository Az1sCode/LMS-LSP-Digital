import { createBrowserRouter, redirect } from "react-router-dom"
import ManagerHome from "../pages/manager/home"
import SignInPage from "../pages/SignIn"
import SignUpPage from "../pages/SignUp"
import SuccessCheckoutPage from "../pages/SuccessCheckOut"
import LayoutDashboard from "../components/layout"
import ManageCoursesPage from "../pages/manager/courses"
import ManageCreateCoursePage from "../pages/manager/create-courses"
import ManageCourseDetailPage from "../pages/manager/courses-detail"
import ManageContentCreatePage from "../pages/manager/course-content-create"
import ManageCoursePreviewPage from "../pages/manager/course-preview"
import { MANAGER_SESSION, STORAGE_KEY } from "../utils/const"
import secureLocalStorage from "react-secure-storage"
import { getAsesisCourse, getCategories, getCourseDetail, getCourses, getDetailContent } from "../services/courseService"
import AsesiPage from "../pages/student/asesi-overview"
import ManageCreateAsesiPage from "../pages/manager/asesi-create"
import ManageAsesisPage from "../pages/manager/asesis"
import { getAsesis, getDetailAsesi } from "../services/asesiService"
import AsesisCourseList from "../pages/asesis-courses-list"
import StudentForm from "../pages/manager/asesi-course-list/asesi-form"
import { getOverviews } from "../services/overviewService"

const router = createBrowserRouter([
  {
    path: "/",
    element: <ManageCoursesPage />
  },
  {
    path: "/manager/sign-in",
    loader: async () => {
      const session = secureLocalStorage.getItem(STORAGE_KEY)

      if (session && session.role === 'manager') {
        throw redirect("/manager")
      }

      return session
    },
    element: <SignInPage />
  },
  {
    path: "/manager/sign-up",
    loader: async () => {
      const session = secureLocalStorage.getItem(STORAGE_KEY)

      if (session && session.role === 'manager') {
        throw redirect("/manager")
      }

      return session
    },
    element: <SignUpPage />
  },
  {
    path: "/success-checkout",
    element: <SuccessCheckoutPage />
  },
  {
    path: "/manager",
    id: MANAGER_SESSION,
    loader: async () => {
      const session = secureLocalStorage.getItem(STORAGE_KEY)

      if (!session || session.role !== "manager") {
        throw redirect("/manager/sign-in")
      }

      return session
    },
    element: <LayoutDashboard />,
    children: [
      {
        index: true,
        loader: async () => {
          const overviews = await getOverviews()

          return overviews?.data
        },
        element: <ManagerHome />
      },
      {
        path: "/manager/courses",
        loader: async () => {
          const data = await getCourses()

          return data
        },
        element: <ManageCoursesPage />
      },
      {
        path: "/manager/courses/create",
        loader: async () => {
          const categories = await getCategories()

          return {categories, course: null}
        },
        element: <ManageCreateCoursePage />
      },
      {
        path: "/manager/courses/edit/:id",
        loader: async ({params}) => {
          const categories = await getCategories()
          const course = await getCourseDetail(params.id)

          return {categories, course: course.data}
        },
        element: <ManageCreateCoursePage />
      },
      {
        path: "/manager/courses/:id",
        loader: async ({params}) => {
          const course = await getCourseDetail(params.id)

          // console.log(course)

          return course?.data
        },
        element: <ManageCourseDetailPage />
      },
      {
        path: "/manager/courses/:id/create",
        element: <ManageContentCreatePage />
      },
      {
        path: "/manager/courses/:id/edit/:contentId",
        loader: async ({params}) => {
          const content = await getDetailContent(params.contentId)

          return content?.data
        },
        element: <ManageContentCreatePage />
      },
      {
        path: "/manager/courses/:id/preview",
        loader: async ({params}) => {
          const course = await getCourseDetail(params.id, true)

          return course?.data
        },
        element: <ManageCoursePreviewPage />
      },
      {
        path: "/manager/asesis",
        loader: async () => {
          const asesis = await getAsesis()

          return asesis?.data
        },
        element: <ManageAsesisPage />
      },
      {
        path: "/manager/asesis/create",
        element: <ManageCreateAsesiPage />
      },
      {
        path: "/manager/asesis/edit/:id",
        loader: async ({params}) => {
          const asesi = await getDetailAsesi(params.id)

          return asesi?.data
        },
        element: <ManageCreateAsesiPage />
      },
      {
        path: '/manager/courses/asesis/:id',
        loader: async ({params}) => {
          const course = await getAsesisCourse(params.id)

          return course?.data
        },
        element: <AsesisCourseList />
      },
      {
        path: '/manager/courses/asesis/:id/add',
        loader: async () => {
          const asesis = await getAsesis()

          return asesis?.data
        },
        element: <StudentForm />
      }
    ]
  },
  {
    path: "/asesi",
    element: <LayoutDashboard isAdmin={false}/>,
    children: [
      {
        index: true,
        element: <AsesiPage />
      },
      {
        path: "/asesi/detail-course/:id",
        element: <ManageCoursePreviewPage />
      },
    ]
  }
])

export default router