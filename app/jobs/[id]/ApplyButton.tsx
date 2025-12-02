"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ApplyButton({ jobId }: { jobId: string }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [applicationStatus, setApplicationStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleApply = async () => {
    if (!session) {
      router.push("/auth/signin");

      return;
    }

    setErrorMessage("");

    try {
      const response = await fetch("/api/jobs/" + jobId + "/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const errorData = await response.json();

        setErrorMessage(errorData.error || "Failed to apply for the job.");
      }

      setApplicationStatus("success");
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("An unknown error occurred.");
      }
      setApplicationStatus("error");
    }
  };

  if (status === "loading") {
    return (
      <button
        disabled
        className="w-full bg-indigo-600 text-white px-6 py-3 rounded-md opacity-50 cursor-not-allowed"
      >
        Loading...
      </button>
    );
  }

  if (applicationStatus === "success") {
    return (
      <div>
        <p className="w-full text-center text-green-600 font-medium">
          You have successfully applied for this position!
        </p>
        <Link
          className="w-full text-center text-indigo-600 font-medium"
          href="/dashboard"
        >
          View your applications
        </Link>
      </div>
    );
  }

  return (
    <>
      <button
        className="w-full bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={handleApply}
      >
        Apply for this position
      </button>
      {applicationStatus === "error" && (
        <p className="mt-2 text-red-600 text-center">{errorMessage}</p>
      )}
    </>
  );
}
