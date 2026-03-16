"use client";

import { Clock as ClockIcon } from "lucide-react";
import { useState, useEffect } from "react";

export function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    return time.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  const formatDate = () => {
    return time.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const getTimeZone = () => {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const shortTimeZone = time
      .toLocaleTimeString("en-US", { timeZoneName: "short" })
      .split(" ")
      .pop();
    return shortTimeZone;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
          <ClockIcon size={20} />
        </div>
        <h2 className="text-xl text-gray-900">My Local Time</h2>
      </div>
      <div className="space-y-2">
        <div className="text-3xl text-gray-900 tabular-nums">
          {formatTime()}
        </div>
        <div className="text-sm text-gray-500">{getTimeZone()}</div>
        <div className="text-sm text-gray-600 pt-2 border-t border-gray-100">
          {formatDate()}
        </div>
      </div>
    </div>
  );
}