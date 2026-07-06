import { AuthProvider } from "@/src/lib/auth/AuthContext";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AuthProvider>{children}</AuthProvider>
    )
}