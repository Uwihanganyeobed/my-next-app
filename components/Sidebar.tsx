import Link from "next/link";
export default function Sidebar() {
    return (
        <aside>
            <div>My Dashboard</div>
            <nav className="flex-1 space-y-2">
                <Link href={'/dashboard'} className="flex items-center px-4">Overview</Link>
                <Link href={'/dashboard/orders'} className="flex items-cneter px-4">Orders</Link>
                <Link href={'/dashboard/products'} className="flex items-cneter px-4">Products</Link>
                <Link href={'/dashboard/users'} className="flex items-cneter px-4">Users</Link>
                <div className="mt-auto">
                    <button className="w-full flex p-3 bg-blue-700 text-white">Logout</button>
                </div>
            </nav>
        </aside>
    )
}