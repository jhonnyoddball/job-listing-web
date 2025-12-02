"use client";

import { Button } from "@heroui/button";
import { GithubIcon } from "@/components/icons";

export default function SignInButton({
  action,
}: {
  action: () => Promise<void>;
}) {
  return (
    <Button
      className="w-full"
      startContent={<GithubIcon />}
      variant="bordered"
      onPress={() => action()}
    >
      Sign in with GitHub
    </Button>
  );
}
