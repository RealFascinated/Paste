"use client";

import { getRelativeTime } from "@/common/utils/date.util";
import Tooltip from "@/components/tooltip";
import { useEffect, useState, useSyncExternalStore } from "react";

type PasteExpiryTimeProps = {
  /**
   * The date the paste expires.
   */
  expiresAt: Date;
};

const emptySubscribe = () => () => {};

export function PasteExpiryTime({ expiresAt }: PasteExpiryTimeProps) {
  const [time, setTime] = useState(() => getRelativeTime(expiresAt));
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const difference = expiresAt.getTime() - new Date().getTime();
    // Don't update if the difference is more than 1 hour
    if (difference > 60 * 60 * 1000) {
      return;
    }

    const timer = setInterval(
      () => {
        setTime(getRelativeTime(expiresAt));
      },
      difference < 60 * 1000 ? 1000 : 60_000
    );

    return () => clearInterval(timer);
  }, [expiresAt]);

  return (
    <Tooltip display={expiresAt.toLocaleString()}>
      <p>Expires {isClient ? time : "..."}</p>
    </Tooltip>
  );
}
