import Sidebar from './Sidebar'

function Layout({ children }) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 flex-1 min-h-screen bg-gray-100">
        {children}
      </div>
    </div>
  )
}

export default Layout