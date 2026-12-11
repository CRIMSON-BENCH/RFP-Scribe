"use client";

import { SignIn } from "@clerk/nextjs";

export default function LoginWidget() {
  return (
    <div className="mt-8 flex justify-center">
      <SignIn routing="hash" signUpUrl="/signup" fallbackRedirectUrl="/dashboard" />
    </div>
  );
}
