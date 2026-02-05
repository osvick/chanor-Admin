"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import LoadingState from "@/app/_ui/LoadingState";
import Status from "@/app/_ui/Status";
import { ChevronLeft, Mail, Phone, Calendar, Shield, Wallet, Smartphone, Activity } from "lucide-react";

export default function CustomerDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["customer", id],
    queryFn: async () => {
      const res = await fetch(`/api/supervisors/customers/${id}`);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  if (isLoading) return <LoadingState message="Fetching profile details..." />;
  if (isError) return <div className="p-10 text-center text-red-500">Customer not found.</div>;

  // ✅ Based on your log, your data is likely inside data.data or just data
  const customer = data?.data || data;

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <button onClick={() => router.back()} className="flex items-center text-sm text-gray-500 hover:text-blue-600 transition-colors">
        <ChevronLeft size={16} className="mr-1" /> Back to Customers
      </button>

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">{customer.name}</h2>
          <p className="text-gray-500 text-sm">User ID: {customer.userId}</p>
        </div>
        <Status label={customer.accountStatus} showDot appearance="subtle" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Personal Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-4">
              <DetailItem icon={<Mail size={18}/>} label="Email" value={customer.email} />
              <DetailItem icon={<Phone size={18}/>} label="Phone" value={customer.phone} />
              <DetailItem icon={<Calendar size={18}/>} label="Member Since" value={new Date(customer.dateRegistered).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} />
              <DetailItem icon={<Smartphone size={18}/>} label="Primary Device" value={customer.device} />
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Account Activity</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-4">
                <DetailItem icon={<Activity size={18}/>} label="Last Active" value={new Date(customer.lastActive).toLocaleString()} />
                <DetailItem 
                   icon={<Shield size={18}/>} 
                   label="Risk Score" 
                   value={<span className={customer.riskScore === 'low' ? 'text-green-600 font-bold' : 'text-orange-600 font-bold'}>{customer.riskScore.toUpperCase()}</span>} 
                />
             </div>
          </div>
        </div>

        {/* Financial Sidebar */}
        <div className="space-y-6">
          <div className="bg-slate-900 p-8 rounded-2xl text-white shadow-xl">
            <div className="flex items-center gap-2 mb-2 opacity-70">
              <Wallet size={16} />
              <span className="text-xs font-bold uppercase tracking-widest">Current Balance</span>
            </div>
            <p className="text-4xl font-mono font-bold mb-4">₦{customer.balance.toLocaleString()}</p>
            <div className={`text-xs inline-flex items-center px-2 py-1 rounded ${customer.balanceChange >= 0 ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
              {customer.balanceChange >= 0 ? '▲' : '▼'} {Math.abs(customer.balanceChange)}% from last month
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">Last Deposit</h4>
            <p className="text-xl font-bold text-gray-900">₦{customer.lastDeposit?.amount.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">{new Date(customer.lastDeposit?.date).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ icon, label, value }: { icon: React.ReactNode, label: string, value: any }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="p-2 bg-gray-50 rounded-lg text-blue-600">{icon}</div>
      <div>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{label}</p>
        <div className="text-gray-900 font-semibold">{value}</div>
      </div>
    </div>
  );
}