"use client";

import { startTransition, useEffect, useState } from "react";

export default function CurrentYear() {
  const [year, setYear] = useState(null);

  useEffect(() => {
    startTransition(() => {
      setYear(new Date().getFullYear());
    });
  }, []);

  return year;
}
