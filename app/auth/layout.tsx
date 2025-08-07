import { Icon } from "@/components/common/icon";
import { AUTH_BACK_BUTTON } from "@/constants/ui";
import { AuthProvider } from "@/lib/auth/AuthContext";
import Link from "next/link";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AuthProvider>
            <div
                className="fixed inset-0 flex items-center justify-center bg-blue-950 z-50">
                <div className="absolute left-12 top-4 text-primary-foreground flex flex-row justify-center items-center"><Link href="/">{AUTH_BACK_BUTTON}<Icon>left-arrow-alt</Icon></Link></div>
                <div className='bg-background rounded-[.9rem] py-10 px-6 min-w-80 space-y-8 relative'
                >
                    {children}
                </div>
            </div>
        </AuthProvider>
    )
}