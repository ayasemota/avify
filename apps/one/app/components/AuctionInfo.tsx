"use client";

import { useState, useEffect } from "react";

interface AuctionInfoProps {
  initialBid?: string;
  variant?: "card" | "trending";
}

export default function AuctionInfo({ initialBid, variant = "card" }: AuctionInfoProps) {
  const [currentBid, setCurrentBid] = useState(initialBid || "0.00");
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    if (!initialBid) {
      setCurrentBid((Math.random() * 3).toFixed(2));
    }

    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, [initialBid]);

  if (variant === "trending") {
    return (
      <div className="flex gap-12">
        <div>
          <h5 className="text-white/50 text-[12px] font-medium tracking-wider mb-1">
            CURRENT BID
          </h5>
          <p className="text-xl sm:text-2xl font-bold text-white">
            {currentBid} ETH
          </p>
        </div>
        <div>
          <h5 className="text-white/50 text-[12px] font-medium tracking-wider mb-1">
            CURRENT TIME
          </h5>
          <p className="text-xl sm:text-2xl font-bold text-white">
            {currentTime || "Loading..."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-between w-full">
      <div>
        <p className="opacity-70 text-white">Current Bid</p>
        <p className="font-bold text-white text-[12px]">{currentBid} ETH</p>
      </div>
      <div className="text-right">
        <p className="opacity-70 text-white">Current Time</p>
        <p className="font-bold text-white text-[12px]">
          {currentTime || "Loading..."}
        </p>
      </div>
    </div>
  );
}
