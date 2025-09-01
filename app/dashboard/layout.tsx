import type { Metadata } from "next";
import '../globals.css'
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
    title: 'Dashboard App',
    description: 'Simple Next Dashboard'
}
export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex flex-col flex-1">
                <Navbar />
                <main className="flex-w p-6 bg-gray-100">
                    {children}
                </main>
            </div>
        </div>
    )
}