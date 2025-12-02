"use client";

import { Button } from "@heroui/button";
import { signOut } from "next-auth/react";

export default function LogOutButton() {
  return (
    <Button
      color="primary"
      variant="flat"
      onPress={() => signOut({ callbackUrl: "/auth/signin" })}
    >
      Sign Out
    </Button>
  );
}
