import { AuthProvider } from "@/src/lib/auth/AuthContext";
import Header from "@/components/layout/Header";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AuthProvider>
            <Header />
            {children}
        </AuthProvider>
    )
}