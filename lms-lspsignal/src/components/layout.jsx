import React from 'react'
import { Link, Outlet, useMatch } from 'react-router-dom'
import Sidebar from './sidebar'
import Topbar from './top-bar'

export default function LayoutDashboard({isAdmin = true}) {
    const isManagerPreview = useMatch("/manager/courses/:id/preview")
    const isStudentPreview = useMatch("/student/detail-course/:id")

  return (
    <>
    {isManagerPreview !== null || isStudentPreview !== null ? (
        <Outlet />
    ) : (
        <div className="flex min-h-screen">
        <Sidebar isAdmin={isAdmin} />
        <main className="flex flex-col flex-1 gap-[30px] p-[30px] ml-[290px]">
            <Topbar />
            <Outlet />
        </main>
    </div>
    )}
    </>
  )
}
