import { resetPasswordAction } from "@/app/actions/auth/auth";

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) return <div>Invalid Link</div>;

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded-lg">
      <h1 className="text-2xl font-bold mb-4">Set New Password</h1>
      <form action={resetPasswordAction} className="space-y-4">
        {/* Hidden input to pass the token back to the server */}
        <input type="hidden" name="token" value={token} />
        
        <div>
          <label className="block text-sm mb-1">New Password</label>
          <input 
            type="password" 
            name="password" 
            required 
            className="w-full p-2 border rounded" 
            minLength={6}
          />
        </div>
        
        <button 
          type="submit" 
          className="w-full bg-black text-white p-2 rounded hover:bg-gray-800"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}
