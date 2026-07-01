import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col items-center font-medium w-full">
            <div className="w-full max-w-[1440px] flex flex-col items-center px-0 sm:px-4">
                <Header />
                <div className="flex-1 w-full">{children}</div>
                <Footer />
            </div>
        </div>
    )
}