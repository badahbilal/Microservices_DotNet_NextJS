"use client";

import { createContext, ReactNode, useContext, useState } from "react";

type AuctionStatusContextValue = {
  finished: boolean;
  setFinished: (value: boolean) => void;
};

const AuctionStatusContext = createContext<AuctionStatusContextValue | null>(
  null
);

const noop: AuctionStatusContextValue = {
  finished: false,
  setFinished: () => {},
};

export function AuctionStatusProvider({
  children,
  initialFinished = false,
}: {
  children: ReactNode;
  initialFinished?: boolean;
}) {
  const [finished, setFinished] = useState(initialFinished);

  return (
    <AuctionStatusContext.Provider value={{ finished, setFinished }}>
      {children}
    </AuctionStatusContext.Provider>
  );
}

export function useAuctionStatus() {
  return useContext(AuctionStatusContext) ?? noop;
}
