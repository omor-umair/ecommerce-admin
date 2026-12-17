import React, { Suspense } from "react";
import AdminProfileView from "@/components/admin/AdminProfileView";
import { fetchAdminProfile } from "@/features/dashboard/aip/profileService";

export const metadata = {
  title: "Profile | Admin",
  description: "Admin profile details and account settings.",
};

export const dynamic = "force-dynamic";

async function ProfileContent() {
  const profile = await fetchAdminProfile();
  return <AdminProfileView initialProfile={profile} />;
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-8 w-44 animate-pulse rounded-lg bg-slate-200" />
          <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}