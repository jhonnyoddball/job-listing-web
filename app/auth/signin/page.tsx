import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { Link } from "@heroui/link";

import { title } from "@/components/primitives";
import SignInButton from "./sign-in-button";
import { signIn } from "@/auth";

export default function SignInPage() {
  async function handleSignIn() {
    "use server";
    await signIn("github", { redirectTo: "/" });
  }

  return (
    <div className="min-h-[calc(100vh-30rem)] flex flex-1 w-full flex-col items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader className="flex flex-col gap-1 px-6 pb-2 pt-6">
          <h1 className={title({ size: "sm", class: "text-center" })}>
            Welcome to the Job board
          </h1>
          <p className="text-center text-small text-default-500">
            Sign in to your account to continue
          </p>
        </CardHeader>
        <CardBody className="px-6 py-4">
          <div className="flex flex-col gap-2">
            <SignInButton action={handleSignIn} />
          </div>
        </CardBody>
        <Divider />
        <CardFooter className="justify-center px-6 py-4">
          <p className="text-center text-tiny text-default-400">
            By signing in, you agree to our{" "}
            <Link className="text-tiny text-default-500" href="#" size="sm">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link className="text-tiny text-default-500" href="#" size="sm">
              Privacy Policy
            </Link>
            .
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
