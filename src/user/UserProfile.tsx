import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type User from "@/models/User";
import useAuth from "@/zustand/Store";

/* ── Static mock user (replace with real data when ready) ── */
const MOCK_USER: User = {
  id: "usr_001",
  name: "John Doe",
  email: "john@example.com",
  enabled: true,
  image: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=John",
  createdAt: "2024-01-15",
  updatedAt: "2024-05-10",
  provider: "LOCAL",
};

export default function UserProfile() {
  const user = useAuth((state)=>state.user);
  const [editData, setEditData] = useState<Partial<User>>({});
  const [isEditing, setIsEditing] = useState(false);

  const initEdit = () => {
    setEditData({ name: user.name, email: user.email });
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({});
    setIsEditing(false);
  };

  const initials = user.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase()
    : user.email[0].toUpperCase();

  return (
    <div className="min-h-screen bg-[#09090B] text-white flex justify-center px-4 py-10">
      <div className="w-full max-w-2xl space-y-5">

        {/* ── Profile Information ── */}
        <div className="rounded-2xl bg-[#18181B] border border-white/10 p-8">
          <h2 className="text-xl font-bold mb-8">Profile Information</h2>

          {/* Avatar */}
          <div className="flex flex-col items-center gap-4 mb-10">
            <Avatar className="h-24 w-24 border-4 border-zinc-700 shadow-lg">
              <AvatarImage src={user.image} />
              <AvatarFallback className="text-xl bg-zinc-800">{initials}</AvatarFallback>
            </Avatar>
            {isEditing && (
              <Button
                variant="outline"
                className="rounded-full px-6 bg-transparent border-zinc-600 text-white hover:bg-zinc-800"
              >
                Change Picture
              </Button>
            )}
          </div>

          {/* ── VIEW MODE ── */}
          {!isEditing && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <ViewField label="Full Name"    value={user.name ?? "—"} />
              <ViewField label="Email"        value={user.email} />
              <ViewField label="Account Type" value={user.provider} />
              <ViewField label="Status"       value={user.enabled ? "Active" : "Inactive"} />
              <ViewField label="Member Since" value={user.createdAt ?? "—"} />
              <ViewField label="Last Updated" value={user.updatedAt ?? "—"} />
            </div>
          )}

          {/* ── EDIT MODE ── */}
          {isEditing && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <EditField
                label="Full Name"
                value={editData.name ?? ""}
                onChange={(v) => setEditData((p) => ({ ...p, name: v }))}
              />
              <EditField
                label="Email"
                value={editData.email ?? ""}
                onChange={(v) => setEditData((p) => ({ ...p, email: v }))}
                type="email"
              />
              {/* Read-only in edit mode too */}
              <ViewField label="Account Type" value={user.provider === "LOCAL" ? "Standard User" : user.provider} />
              <ViewField label="Status"       value={user.enabled ? "Active" : "Disabled"} />
            </div>
          )}

          {/* Buttons */}
          <div className="mt-8 flex gap-3">
            {!isEditing ? (
              <Button
                onClick={initEdit}
                className="w-full rounded-full bg-white text-black font-semibold hover:bg-zinc-200 py-5"
              >
                Edit Profile
              </Button>
            ) : (
              <>
                <Button
                  onClick={handleSave}
                  className="flex-1 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 py-5"
                >
                  Save Changes
                </Button>
                <Button
                  onClick={handleCancel}
                  variant="outline"
                  className="flex-1 rounded-full bg-transparent border-zinc-600 text-white hover:bg-zinc-800 py-5"
                >
                  Cancel
                </Button>
              </>
            )}
          </div>
        </div>

        {/* ── Account Settings ── */}
        <div className="rounded-2xl bg-[#18181B] border border-white/10 p-8">
          <h2 className="text-xl font-bold mb-6">Account Settings</h2>
          <div className="space-y-4">
            <Button
              variant="outline"
              className="w-full rounded-full py-5 bg-transparent border-zinc-600 text-white hover:bg-zinc-800"
            >
              Change Password
            </Button>
            <Button className="w-full rounded-full py-5 bg-red-800 hover:bg-red-700 text-white font-semibold">
              Delete Account
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}

/* ── Read-only field ── */
function ViewField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm text-zinc-400">{label}</span>
      <div className="rounded-xl bg-zinc-800/70 border border-zinc-700 px-4 py-3 text-sm text-white">
        {value}
      </div>
    </div>
  );
}

/* ── Editable field ── */
function EditField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-sm text-zinc-400">{label}</Label>
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl bg-zinc-800/70 border-zinc-700 text-white focus-visible:ring-zinc-500"
      />
    </div>
  );
}