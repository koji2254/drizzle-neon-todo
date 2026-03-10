import { verifyEmailAction } from "@/app/actions/auth/auth";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return <div>Invalid Link</div>;
  }

  // Automatically trigger verification
  await verifyEmailAction(token);

  // The action handles the redirect, so this UI rarely shows 
  // unless there is a delay or error.
  return <div>Verifying...</div>;
}
