import { BackArrowIcon } from "@/components/common/icons/authIcons";
import { AUTH_BACK_BUTTON } from "@/constants/ui";
import { AuthProvider } from "@/src/lib/auth/AuthContext";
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
                <div className="absolute left-8 top-6 text-primary-foreground"><Link href="/" className="flex flex-row items-center gap-2 text-base"><span>{AUTH_BACK_BUTTON}</span><BackArrowIcon className="w-5 h-5" /></Link></div>
                <div className='bg-background rounded-[.9rem] py-10 px-8 w-full max-w-[450px] h-[700px] max-h-[92vh] space-y-8 overflow-y-auto'>
                    {children}
                </div>
            </div>
        </AuthProvider>
    )
}