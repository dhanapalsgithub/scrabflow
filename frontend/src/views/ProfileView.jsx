import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { api, formatApiError } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { ROLE_LABELS } from "@/lib/menu";
import { inputCls } from "@/lib/format";
import { Panel, PageHeader } from "@/components/reloop/Primitives";

const Field = ({ label, children }) => (
  <div>
    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-amber-800/80">
      {label}
    </label>
    {children}
  </div>
);

const PasswordForm = () => {
  const [pw, setPw] = useState({ current_password: "", new_password: "" });
  const save = async (e) => {
    e.preventDefault();
    try {
      await api.put("/me/password", pw);
      toast.success("Password updated");
      setPw({ current_password: "", new_password: "" });
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };
  return (
    <form onSubmit={save} className="space-y-4" data-testid="password-form">
      <Field label="Current Password">
        <Input
          data-testid="current-password-input"
          type="password"
          required
          value={pw.current_password}
          onChange={(e) => setPw({ ...pw, current_password: e.target.value })}
          className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
        />
      </Field>
      <Field label="New Password">
        <Input
          data-testid="new-password-input"
          type="password"
          required
          minLength={6}
          value={pw.new_password}
          onChange={(e) => setPw({ ...pw, new_password: e.target.value })}
          className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
        />
      </Field>
      <button
        type="submit"
        data-testid="change-password-btn"
        className="inline-flex h-10 items-center justify-center rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 px-4 text-sm font-black text-amber-950 transition-colors cursor-pointer"
      >
        Update Password
      </button>
    </form>
  );
};

export default function ProfileView() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user.name || "",
    phone: user.phone || "",
    organization: user.organization || "",
    district: user.district || "",
    address: user.address || "",
  });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put("/me", form);
      updateUser(data);
      toast.success("Profile saved");
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  return (
    <div className="space-y-6 rounded-3xl bg-[#FFFDF7] border border-amber-200/90 p-4 sm:p-6 shadow-xs">
      <PageHeader title="Profile" subtitle={`${user.email} · ${ROLE_LABELS[user.role]}`} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-amber-200/80 bg-white p-1">
          <Panel title="Account Details" className="border-0 shadow-none">
            <form onSubmit={save} className="grid gap-4 sm:grid-cols-2" data-testid="profile-form">
              <Field label="Full Name">
                <Input
                  data-testid="profile-name-input"
                  required
                  value={form.name}
                  onChange={set("name")}
                  className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
                />
              </Field>
              <Field label="Phone">
                <Input
                  data-testid="profile-phone-input"
                  value={form.phone}
                  onChange={set("phone")}
                  className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
                />
              </Field>
              <Field label="Organization">
                <Input
                  data-testid="profile-org-input"
                  value={form.organization}
                  onChange={set("organization")}
                  className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
                />
              </Field>
              <Field label="District">
                <Input
                  data-testid="profile-district-input"
                  value={form.district}
                  onChange={set("district")}
                  className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Default Pickup Address">
                  <Input
                    data-testid="profile-address-input"
                    value={form.address}
                    onChange={set("address")}
                    className={`${inputCls} border-amber-300 bg-white text-amber-950 focus:border-amber-500`}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  data-testid="save-profile-btn"
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-[#FFCA20] hover:bg-[#f5be0f] border border-amber-400/70 px-5 text-sm font-black text-amber-950 transition-colors cursor-pointer"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </Panel>
        </div>
        <div className="rounded-2xl border border-amber-200/80 bg-white p-1">
          <Panel title="Change Password" className="border-0 shadow-none">
            <PasswordForm />
          </Panel>
        </div>
      </div>
    </div>
  );
}