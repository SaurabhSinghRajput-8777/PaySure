import { syncUser } from "@/actions/sync-user";
import { redirect } from "next/navigation";

export default async function OnboardingPage() {
  // 1. Run the sync (Create user in DB if they don't exist)
  const user = await syncUser();

  // 2. If something went wrong, go back to login
  if (!user) {
    redirect("/login");
  }

  // 3. Route them based on their Role
  if (user.role === "CLIENT") {
    redirect("/client/dashboard");
  } else if (user.role === "AGENCY") {
    redirect("/agency/dashboard");
  } else {
    // Default to Freelancer
    redirect("/freelancer/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-lg animate-pulse">Setting up your account...</p>
    </div>
  );
}