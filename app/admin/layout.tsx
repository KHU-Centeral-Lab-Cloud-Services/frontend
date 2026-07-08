import { AuthProvider } from "@/src/lib/auth/AuthContext";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AuthProvider>
            <main className="pt-16 pb-[111px] w-full">
            {children}
            </main>
        </AuthProvider>
    )
}