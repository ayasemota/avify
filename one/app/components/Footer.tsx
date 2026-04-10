import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <>
      <footer className="container mx-auto py-10 px-8 border-t border-purple/30">
        <div className="gap-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 lg:flex flex-wrap justify-between items-center">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="text-white/70 font-[20px] max-w-100">
              The largest NFT Marketplace. Unique and authentic digital
              creations. Made possible by blockchain technology.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-bold">My Account</h4>
            <Link href="#" className="text-white/70 hover:text-purple">
              Profile
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              Collection
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              Favorites
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              Settings
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-bold">Marketplace</h4>
            <Link href="#" className="text-white/70 hover:text-purple">
              Explore
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              All NFT
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              Collectables
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              All World
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-bold">Resources</h4>
            <Link href="#" className="text-white/70 hover:text-purple">
              Help Center
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              Partners
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              Blog
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              Newsletter
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-bold">Company</h4>
            <Link href="#" className="text-white/70 hover:text-purple">
              About Us
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              Career
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              Support
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              Ranking
            </Link>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-6">
          <p className="text-white/70 font-[20px] max-w-100">
            2022 &copy; Copyright NFT. All Rights Reserved
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="#" className="text-white/70 hover:text-purple">
              Terms of Service
            </Link>
            <Link href="#" className="text-white/70 hover:text-purple">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
