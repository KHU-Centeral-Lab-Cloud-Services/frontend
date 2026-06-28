import { AuthProvider } from "@/src/lib/auth/AuthContext";

export default function UserLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AuthProvider>{children}</AuthProvider>
    )
}