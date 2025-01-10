import { AuthProvider } from "@/lib/auth/AuthContext";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AuthProvider>
            <div
                className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                <div className='bg-background rounded-[.9rem] py-10 px-6 min-w-80 space-y-8 relative'
                >
                    {children}
                </div>
            </div>
        </AuthProvider>
    )
}