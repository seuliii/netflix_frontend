import { Button } from "@/components/ui/button"

const Header = () => {
    const loginBtnText = "로그인";
    return (
        <header className="bg-gray-100 border-b-4 ">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

                {/* Left - Site Name */}
                <div className="text-lg font-semibold text-gray-700">
                    🔎StreamFinder
                </div>

                {/* Right - Menu */}
                <div className="flex items-center gap-8 text-gray-700">
                    <a href="#" className="hover:text-black transition">
                        통계
                    </a>
                    <a href="#" className="hover:text-black transition">
                        마이페이지
                    </a>
                    <Button>
                        {loginBtnText}
                    </Button>
                </div>
            </div>
        </header>
    );
};

export default Header;