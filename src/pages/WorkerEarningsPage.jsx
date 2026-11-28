import React, { useState } from 'react';
import AdminLayout from '../components/layout/AdminLayout';
import { useApp } from '../context/AppContext';

export default function WorkerEarningsPage() {
  const { notify } = useApp();
  const [payoutModalOpen, setPayoutModalOpen] = useState(false);
  const [bankModalOpen, setBankModalOpen] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState('3450');
  const [upiId, setUpiId] = useState('rajesh.kumar@okhdfcbank');

  // Weekly earnings breakdown for the bar chart
  const weeklyData = [
    { day: 'Mon', amount: 1450, height: '45%' },
    { day: 'Tue', amount: 2100, height: '65%' },
    { day: 'Wed', amount: 1800, height: '55%' },
    { day: 'Thu', amount: 3200, height: '100%' },
    { day: 'Fri', amount: 2400, height: '75%' },
    { day: 'Sat', amount: 2850, height: '90%' },
    { day: 'Sun', amount: 1950, height: '60%' }
  ];

  // Transaction history records
  const transactions = [
    {
      id: 'TXN-9801',
      date: 'Oct 24, 2026',
      service: 'Deep Kitchen Cleaning',
      customer: 'Amitabh Sharma',
      gross: 950,
      fee: 100,
      net: 850,
      status: 'Processing',
      method: 'UPI Auto-Transfer'
    },
    {
      id: 'TXN-9784',
      date: 'Oct 23, 2026',
      service: 'Sofa Shampooing & Anti-Dustmite',
      customer: 'Kavita Chawla',
      gross: 899,
      fee: 100,
      net: 799,
      status: 'Paid',
      method: 'Direct Bank Transfer'
    },
    {
      id: 'TXN-9752',
      date: 'Oct 22, 2026',
      service: 'Full Home Sanitization',
      customer: 'Pooja Verma',
      gross: 2400,
      fee: 200,
      net: 2200,
      status: 'Paid',
      method: 'Direct Bank Transfer'
    },
    {
      id: 'TXN-9710',
      date: 'Oct 21, 2026',
      service: 'Ceiling Fan & Switchboard Wiring',
      customer: 'Vikas Malhotra',
      gross: 550,
      fee: 55,
      net: 495,
      status: 'Paid',
      method: 'UPI Auto-Transfer'
    },
    {
      id: 'TXN-9688',
      date: 'Oct 19, 2026',
      service: 'Bathroom Exhaust & Deep Scrubbing',
      customer: 'Deepak Saxena',
      gross: 780,
      fee: 81,
      net: 699,
      status: 'Paid',
      method: 'Direct Bank Transfer'
    }
  ];

  const handleRequestPayout = (e) => {
    e.preventDefault();
    setPayoutModalOpen(false);
    notify(`Payout request of ₹${payoutAmount} submitted successfully! Transferred within 2 hours.`, 'success');
  };

  const handleUpdateBank = (e) => {
    e.preventDefault();
    setBankModalOpen(false);
    notify('Bank & UPI details updated successfully!', 'success');
  };

  return (
    <AdminLayout role="worker">
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2.5">
              <span className="material-symbols-outlined text-emerald-600 text-3xl">account_balance_wallet</span>
              Earnings & Payouts
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Track your service revenues, platform fee breakdowns, and transfer balances.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setBankModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 text-xs font-bold hover:bg-gray-50 shadow-xs transition-colors"
            >
              <span className="material-symbols-outlined text-base">account_balance</span>
              Payout Settings
            </button>
            <button
              onClick={() => setPayoutModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all"
            >
              <span className="material-symbols-outlined text-base">payments</span>
              Withdraw Balance
            </button>
          </div>
        </div>

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1 */}
          <div className="bg-emerald-600 text-white p-5 rounded-2xl shadow-elevated relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-xs font-bold text-emerald-100 uppercase tracking-wider">Available Balance</p>
              <p className="text-3xl font-black mt-2">₹3,450</p>
              <div className="mt-3 flex items-center justify-between text-xs font-medium text-emerald-100">
                <span>Ready for instant transfer</span>
                <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold">0% Payout Fee</span>
              </div>
            </div>
            <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-8xl text-emerald-500/30">
              account_balance_wallet
            </span>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-card">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">This Week</p>
            <p className="text-3xl font-black text-gray-900 mt-2">₹15,750</p>
            <p className="text-xs text-emerald-600 font-bold mt-3 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              +18.4% vs last week
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-card">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Lifetime Earnings</p>
            <p className="text-3xl font-black text-gray-900 mt-2">₹1,48,920</p>
            <p className="text-xs text-gray-500 font-medium mt-3">Across 184 completed jobs</p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-card">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Avg. Job Value</p>
            <p className="text-3xl font-black text-gray-900 mt-2">₹809</p>
            <p className="text-xs text-indigo-600 font-bold mt-3">Top 10% in Noida Region</p>
          </div>
        </div>

        {/* Analytics & Breakdown Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weekly Bar Chart */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-200 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-black text-gray-900">Weekly Revenue Flow</h3>
                <p className="text-xs text-gray-500">Daily earnings over the past 7 days</p>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg">
                Total: ₹15,750
              </span>
            </div>

            {/* Custom CSS Bar Chart */}
            <div className="h-48 flex items-end justify-between gap-3 pt-6 pb-2 border-b border-gray-100">
              {weeklyData.map((item) => (
                <div key={item.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-[10px] font-bold text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    ₹{item.amount}
                  </span>
                  <div
                    style={{ height: item.height }}
                    className="w-full max-w-[36px] bg-emerald-500 hover:bg-emerald-600 rounded-t-lg transition-all duration-300 relative"
                  />
                  <span className="text-xs font-bold text-gray-500">{item.day}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 mt-4">
              <span>Peak Day: Thursday (₹3,200)</span>
              <span>Platform Service Commission: Fixed 10%</span>
            </div>
          </div>

          {/* Connected Payout Account */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-card flex flex-col justify-between">
            <div>
              <h3 className="text-base font-black text-gray-900">Payout Destination</h3>
              <p className="text-xs text-gray-500 mt-1">Earnings will be credited to this verified account</p>

              <div className="mt-4 p-4 rounded-xl bg-surface-container border border-gray-200 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-black text-gray-700">
                    UPI
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Primary UPI ID</p>
                    <p className="text-xs text-gray-600 font-mono">{upiId}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-emerald-700 font-bold bg-emerald-50 p-2 rounded-lg">
                  <span className="material-symbols-outlined text-sm">verified</span>
                  Verified & Ready for Instant Settlement
                </div>
              </div>

              <div className="mt-4 space-y-2 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Settlement Frequency:</span>
                  <span className="font-bold text-gray-900">Instant / On-Demand</span>
                </div>
                <div className="flex justify-between">
                  <span>GST / TDS Compliance:</span>
                  <span className="font-bold text-gray-900">Updated (Form 16A)</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setBankModalOpen(true)}
              className="mt-6 w-full py-2.5 px-4 rounded-xl border border-gray-200 bg-white text-gray-700 text-xs font-bold hover:bg-gray-50 transition-colors"
            >
              Update Payout Method
            </button>
          </div>
        </div>

        {/* Recent Transactions Table */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-card overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="text-base font-black text-gray-900">Transaction & Payout History</h3>
              <p className="text-xs text-gray-500 mt-0.5">Itemized statement of your jobs and settlements</p>
            </div>
            <button
              onClick={() => notify('Downloading CSV tax statement...', 'info')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
            >
              <span className="material-symbols-outlined text-base">download</span>
              Export Statement
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50/75 text-gray-500 uppercase font-bold border-b border-gray-100 text-[10px]">
                <tr>
                  <th className="px-6 py-3.5">Transaction</th>
                  <th className="px-6 py-3.5">Date</th>
                  <th className="px-6 py-3.5">Customer & Service</th>
                  <th className="px-6 py-3.5 text-right">Gross Price</th>
                  <th className="px-6 py-3.5 text-right">Platform Fee (10%)</th>
                  <th className="px-6 py-3.5 text-right">Net Earned</th>
                  <th className="px-6 py-3.5 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                {transactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-gray-900">{txn.id}</td>
                    <td className="px-6 py-4 text-gray-500 whitespace-nowrap">{txn.date}</td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-900">{txn.service}</p>
                      <p className="text-[11px] text-gray-500">{txn.customer}</p>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-gray-900">₹{txn.gross}</td>
                    <td className="px-6 py-4 text-right text-rose-600">-₹{txn.fee}</td>
                    <td className="px-6 py-4 text-right font-black text-emerald-700 text-sm">₹{txn.net}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        txn.status === 'Paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {txn.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Withdrawal Modal */}
        {payoutModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 animate-in zoom-in-95">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-black text-gray-900">Instant Balance Withdrawal</h3>
                <button
                  onClick={() => setPayoutModalOpen(false)}
                  className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form onSubmit={handleRequestPayout} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Withdrawal Amount (₹)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-500 font-bold">₹</span>
                    <input
                      type="number"
                      max="3450"
                      min="100"
                      value={payoutAmount}
                      onChange={(e) => setPayoutAmount(e.target.value)}
                      className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      required
                    />
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">Available balance: ₹3,450</p>
                </div>

                <div className="bg-surface-container p-3 rounded-xl text-xs space-y-1">
                  <p className="font-bold text-gray-900">Receiving to:</p>
                  <p className="text-gray-600 font-mono">{upiId}</p>
                  <p className="text-emerald-700 font-semibold text-[11px]">Instant settlement (usually under 15 mins)</p>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setPayoutModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-md shadow-emerald-600/20"
                  >
                    Confirm & Withdraw
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Bank Details Modal */}
        {bankModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 animate-in zoom-in-95">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-black text-gray-900">Payout Settings</h3>
                <button
                  onClick={() => setBankModalOpen(false)}
                  className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form onSubmit={handleUpdateBank} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Primary UPI ID
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="yourname@okhdfcbank"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Bank Account Number (Optional fallback)
                  </label>
                  <input
                    type="password"
                    defaultValue="50100492819283"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs text-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    IFSC Code
                  </label>
                  <input
                    type="text"
                    defaultValue="HDFC0001234"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs font-mono uppercase text-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setBankModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-md shadow-emerald-600/20"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
