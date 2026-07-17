import Link from "next/link";

export default function Header() {
    return (
        <header className="header-container bg-[#F6F6F6]">
            <div className="header-layout max-w-[1300px] mx-auto flex items-center justify-between">
                <div className="logo-img">
                    <a href="/">
                        <img src="/img/logo.svg" alt="logo" className="logo" />
                    </a>
                </div>
                <div className="header-inner flex gap-[35px] items-center justify-center">
                    <nav className="menu-con">
                        <ul className="menu-content flex gap-[35px] text-[15px]/[20px] font-semibold items-center justify-center">
                            <li className="menu-item py-[5px] px-[15px] rounded-[5px] bg-gradient-to-r from-[#FA0C53] to-[#9220AF] text-neutral-50">
                                <Link href="/shop">SHOP</Link>
                            </li>
                            <li className="menu-item">
                                <Link  href="/courses">COURSES</Link>
                            </li>
                            <li className="menu-item">
                                <Link  href="/">Home</Link>
                            </li>
                            <li className="menu-item">
                                <Link  href="/">COMMUNITY</Link>
                            </li>
                            <li className="menu-item">
                                <Link  href="/">BLOG</Link>
                            </li>
                        </ul>
                    </nav>
                    <div className="menu-icons flex items-center justify-center gap-[40px]">
                        <a href="/">
                            <img src="/img/search.svg" alt="search" className="search" />
                        </a>
                        <a href="/">
                            <img src="/img/profile.svg" alt="profile" className="profile" />
                        </a>
                        <a href="/">
                            <img src="/img/cart.svg" alt="cart" className="cart" />
                        </a>
                    </div>
                </div>
            </div>
        </header>
    )
}