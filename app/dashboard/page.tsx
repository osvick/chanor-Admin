import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import DashboardClient from "./DashboardClient";

export default async function Page() {
  const authContext = await auth();

  if (!authContext.userId) {
    redirect("/sign-in");
  }

  // ✅ No API calls here
  return <DashboardClient />;
}
