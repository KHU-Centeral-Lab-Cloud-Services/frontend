import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col items-center font-medium">
            <div className="w-11/12 flex flex-col items-center">
                <Header />
                <div className="flex-1 w-full">{children}</div>
                <Footer />
            </div>
        </div>
    )
}