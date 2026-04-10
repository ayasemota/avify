import Link from "next/link";
import Logo from "./Logo";
import Button from "./Button";

export default function Navbar() {
  return (
    <>
      <nav className="fixed w-full z-50 bg-background/70 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-8 flex items-center justify-between py-6">
          <div className="flex gap-28">
            <Link href="/">
              <Logo />
            </Link>
            <div className="hidden md:flex items-center gap-10">
              <Link href="#" className="hover:text-purple transition-opacity">
                Home
              </Link>
              <Link href="#" className="hover:text-purple transition-opacity">
                Leaderboard
              </Link>
              <Link href="#" className="hover:text-purple transition-opacity">
                About
              </Link>
              <Link href="#" className="hover:text-purple transition-opacity">
                Statistics
              </Link>
            </div>
          </div>
          <Link href="#">
            <Button text="Connect Wallet" />
          </Link>
        </div>
      </nav>
    </>
  );
}