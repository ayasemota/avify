import Image from "next/image";
import Arrow from "../components/Arrow";
import Button from "../components/Button";
import CountUp from "../components/CountUp";
import AuctionInfo from "../components/AuctionInfo";
import Navbar from "../components/Navbar";
import NfCard from "../components/NfCard";
import Link from "next/link";
import Footer from "../components/Footer";

export default function Landing() {
  return (
    <>
      <Navbar />
      <section className="mt-12 lg:mt-0 container mx-auto px-8 flex flex-wrap gap-10 items-center justify-center md:justify-between min-h-dvh py-20">
        <div className="text-center md:text-left">
          <div className="flex flex-col gap-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold max-w-140 leading-tight">
              Explore, Collect and Sell Treasured NFTs Worldwide
            </h1>
            <p className="max-w-89">
              A platform where buyers and sellers can exchange unique artwork
              for over 1000 artists.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <Button text="Explore" />
              <Button text="Create NFT" variant="secondary" />
            </div>
          </div>
          <div className="flex gap-10 pt-12 justify-center lg:justify-start">
            <div className="text-center">
              <h2 className="text-[30px] font-500">
                <CountUp end={1023} />
              </h2>
              <p className="text-[12px]">Collections</p>
            </div>
            <div className="text-center">
              <h2 className="text-[30px] font-500">
                <CountUp end={765} />
              </h2>
              <p className="text-[12px]">Active Users</p>
            </div>
            <div className="text-center">
              <h2 className="text-[30px] font-500">
                <CountUp end={103} />
              </h2>
              <p className="text-[12px]">Auctions</p>
            </div>
          </div>
        </div>
        <div className="hidden lg:flex absolute right-[45%]">
          <Arrow />
        </div>
        <div className="flex relative">
          <div className="-rotate-20 hidden lg:flex absolute right-44 top-16">
            <NfCard
              name="Emerson Philips"
              imageOne="/one.png"
              imageTwo="/two.png"
            />
          </div>
          <div className="z-1">
            <NfCard
              name="Emerson Philips"
              imageOne="/three.png"
              imageTwo="/two.png"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto py-10 px-8">
        <div className="text-center flex flex-col gap-4 items-center">
          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl">
            Trending On The Week
          </h1>
          <p className="max-w-120 text-white/50">
            Various kind of NFTs are trending the trend will be reset every
            week. Don&apos;t miss out on the best NFTs Every week.
          </p>
        </div>

        <div className="mt-14 p-1 text-[10px] bg-linear-to-r from-blue-600 to-purple-600 rounded-[20px]">
          <div className="flex flex-wrap lg:flex-nowrap gap-8 items-center text-center md:text-start justify-center lg:justify-start bg-background backdrop-blur-md p-3 rounded-[20px]">
            <Image
              src="/two.png"
              alt=""
              width={500}
              height={500}
              className="rounded-[20px]"
            />
            <div className="py-6 flex flex-col gap-6">
              <h1 className="font-bold text-2xl sm:text-4xl">
                Trending On The Week
              </h1>
              <div className="flex justify-center md:justify-start items-center gap-2">
                <Image
                  src="/two.png"
                  alt=""
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <div>
                  <div>
                    <p className="font-semibold text-white inline">
                      Emerson Philips
                    </p>
                    <Image
                      src="/verified.svg"
                      alt=""
                      width={9}
                      height={9}
                      className="inline ml-1"
                    />
                  </div>
                </div>
              </div>
              <div>
                <p className="text-[15px] max-w-115 text-white/70">
                  We are a community based collection project featuring 3D
                  artwork. 3D sneakers head comes in all kind of evil shapes ,
                  traits and sizes which with few surprise along the way.
                </p>
              </div>
              <div className="flex gap-30">
                <AuctionInfo variant="trending" />
              </div>
              <Link href="#">
                <Button text="Place a Bid" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto py-10 px-8 text-center md:text-start">
        <div className="flex flex-wrap flex-col-reverse lg:flex-row justify-center items-center gap-14">
          <div className="flex relative">
            <div className="-rotate-20 hidden lg:flex relative -right-50 top-14">
              <NfCard
                name="Emerson Philips"
                imageOne="/one.png"
                imageTwo="/two.png"
              />
            </div>
            <div className="z-1">
              <NfCard
                name="Emerson Philips"
                imageOne="/three.png"
                imageTwo="/two.png"
              />
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl max-w-150">
              NFT that make&apos;s you look more professional
            </h1>
            <p className="max-w-120 text-white/50">
              Various trending NFT news will be reset every week . Don&apos;t
              miss out the best news every week!.
            </p>
            <div>
              <Button text="Place a Bid" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
