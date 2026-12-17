import { useAuth } from "@/context/AuthContext";
import PurgeAllDataModal from "@/components/reloop/PurgeAllDataModal";

export default function AdminDangerZone({ onDataCleared }) {
  const { user } = useAuth();

  if (user?.role !== "admin") return null;

  return (
    <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50/50 p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-rose-800">Danger Zone · Reset User Data</h3>
          <p className="mt-1 text-xs text-rose-700/80">
            Delete all pickups, uploaded files, login attempt logs, and non-admin user accounts across the platform.
          </p>
        </div>

        <PurgeAllDataModal
          onPurged={(summary) => {
            if (typeof onDataCleared === "function") {
              onDataCleared(summary);
            }
          }}
        />
      </div>
    </div>
  );
}