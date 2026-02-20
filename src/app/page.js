"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { RingLoader } from "react-spinners";

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/dashboard");
  }, []);
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <RingLoader color="#4acac6" size={60} />;
    </div>
  );
}
