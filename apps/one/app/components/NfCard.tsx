"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Button from "./Button";
import AuctionInfo from "./AuctionInfo";

interface NfCardProps {
  name: string;
  imageOne: string;
  imageTwo: string;
}

export default function NfCard(props: NfCardProps) {
  const [artistPrice, setArtistPrice] = useState("0.00");

  useEffect(() => {
    setArtistPrice((Math.random() * 3).toFixed(2));
  }, []);

  return (
    <>
      <div className="max-w-80 w-full p-1 text-[10px] bg-linear-to-r from-blue-600 to-purple-600 hover:scale-105 transition-transform duration-300">
        <div>
          <Image
            src={props.imageOne}
            alt=""
            width={320}
            height={320}
            className="object-cover"
          />
        </div>
        <div className="bg-background/70 backdrop-blur-md p-3 flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Image
                src={props.imageTwo}
                alt=""
                width={32}
                height={32}
                className="rounded-full"
              />
              <div>
                <div className="flex items-center gap-1">
                  <p className="font-semibold text-white">{props.name}</p>
                  <Image src="/verified.svg" alt="" width={9} height={9} />
                </div>
                <p className="opacity-70 text-white">{artistPrice} ETH</p>
              </div>
            </div>
            <Button text="Place a Bid" />
          </div>
          <div className="h-[0.5px] bg-white/20"></div>
          <AuctionInfo />
        </div>
      </div>
    </>
  );
}
