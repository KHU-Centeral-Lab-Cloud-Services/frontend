import { AuthProvider } from "@/lib/auth/AuthContext";

export default function UserLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AuthProvider>{children}</AuthProvider>
    )
}