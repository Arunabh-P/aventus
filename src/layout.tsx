import type { FC, ReactNode } from "react"
import Navbar from "./components/Navbar"

type LayoutType = {
    children: ReactNode
}
const Layout: FC<LayoutType> = ({ children }) => {
    return (
        <div>
            <Navbar />
            <div className="px-12 bg-primary  h-[80vh] flex justify-center items-center">{children}</div>
        </div>
    )
}

export default Layout