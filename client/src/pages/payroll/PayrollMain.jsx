import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiDollarSign,
  FiUsers,
  FiCheckCircle,
  FiClock,
  FiChevronRight,
  FiTrendingUp,
  FiFileText,
  FiFilter,
  FiMoreVertical,
  FiPieChart
} from 'react-icons/fi';

const PayrollMain = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  const [metrics, setMetrics] = useState({
    totalEmployees: 0,
    paidEmployees: 0,
    pendingPayments: 0,
    payrollCost: 0,
  });

  const [payrollDistribution, setPayrollDistribution] = useState([]);
  const [recentPayroll, setRecentPayroll] = useState([]);

  // filter stages for cycling
  const filters = ["All", "Paid", "Pending", "High Salary"];
  const handleFilterClick = () => {
    const index = filters.indexOf(filter);
    const next = (index + 1) % filters.length;
    setFilter(filters[next]);
  };

  const filteredPayroll = recentPayroll.filter((emp) => {
    if (filter === "All") return true;
    if (filter === "Paid") return emp.status === "Paid";
    if (filter === "Pending") return emp.status === "Pending";
    if (filter === "High Salary") {
      const num = parseInt(emp.net.replace(/[^0-9]/g, ""), 10);
      return num > 70000;
    }
    return true;
  });

  useEffect(() => {

    setTimeout(() => {

      setMetrics({
        totalEmployees: 120,
        paidEmployees: 95,
        pendingPayments: 25,
        payrollCost: "₹45,80,000"
      });

      setPayrollDistribution([
        { dept: "Teaching Staff", amount: 1800000, color: "bg-blue-500" },
        { dept: "Administration", amount: 900000, color: "bg-indigo-500" },
        { dept: "IT Department", amount: 650000, color: "bg-orange-500" },
        { dept: "Support Staff", amount: 350000, color: "bg-green-500" },
      ]);

      setRecentPayroll([
        { id: 1, name: "Dr. Rajesh Kumar", dept: "Computer Science", net: "₹85,000", status: "Paid", date: "3 Mar 2026" },
        { id: 2, name: "Anita Sharma", dept: "Administration", net: "₹52,000", status: "Pending", date: "-" },
        { id: 3, name: "Suresh Babu", dept: "IT Support", net: "₹40,000", status: "Paid", date: "2 Mar 2026" },
        { id: 4, name: "Meera Nair", dept: "Mathematics", net: "₹78,000", status: "Pending", date: "-" }
      ]);

      setLoading(false);

    }, 800);

  }, []);

  const getStatusBadge = (status) => {
    const styles = {
      Paid: "bg-green-50 text-green-600 border-green-100",
      Pending: "bg-orange-50 text-orange-600 border-orange-100",
    };

    return (
      <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${styles[status]}`}>
        {status}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex-1 overflow-y-auto bg-gray-50/30 p-8 min-h-screen flex items-center justify-center animate-pulse">
        <div className="flex flex-col items-center gap-4 text-orange-500">
          <FiDollarSign size={48} className="animate-bounce" />
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Loading Payroll Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Payroll Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage salaries, payroll processing, and employee payments.
          </p>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
            <FiFileText />
            Generate Report
          </button>

          <button
            onClick={() => navigate("/payroll/run")}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
          >
            <FiDollarSign />
            Run Payroll
          </button>
        </div>
      </div>

      {/* METRIC CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        {[
          { label: "Total Employees", value: metrics.totalEmployees, icon: FiUsers, path: "/employees" },
          { label: "Employees Paid", value: metrics.paidEmployees, icon: FiCheckCircle, filter: "Paid" },
          { label: "Pending Payments", value: metrics.pendingPayments, icon: FiClock, filter: "Pending" },
          { label: "Monthly Payroll Cost", value: metrics.payrollCost, icon: FiDollarSign }
        ].map((metric, idx) => (

          <button
            key={idx}
            onClick={() => {
              if (metric.path) {
                navigate(metric.path)
              }
              if (metric.filter) {
                setFilter(metric.filter)
              }
            }}
            className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all text-left hover:scale-[1.02]"
          >

            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{metric.label}</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-2">{metric.value}</h3>
              </div>

              <div className="p-3 rounded-lg bg-orange-50 text-orange-600">
                <metric.icon size={20} />
              </div>
            </div>

          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* MAIN CONTENT */}

        <div className="lg:col-span-2 space-y-8">

          {/* PAYROLL DISTRIBUTION */}

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">

            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Payroll Cost by Department</h2>

              <button
                onClick={() => navigate("/payroll/reports")}
                className="text-sm font-medium text-orange-600 hover:text-orange-700 flex items-center gap-1"
              >
                View Report <FiChevronRight size={16} />
              </button>

            </div>

            <div className="space-y-4">

              {payrollDistribution.map((dept, idx) => (
                <div key={idx} className="flex items-center justify-between">

                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${dept.color}`}></div>
                    <span className="text-sm font-medium text-gray-700">{dept.dept}</span>
                  </div>

                  <span className="text-sm font-semibold text-gray-900">
                    ₹{dept.amount.toLocaleString()}
                  </span>

                </div>
              ))}

            </div>

          </div>


          {/* RECENT PAYROLL TABLE */}

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">

            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Recent Payroll</h2>

              <button
                onClick={handleFilterClick}
                className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-50 border rounded-lg hover:bg-orange-50"
              >
                <FiFilter size={16} />
                {filter}
              </button>
            </div>

            <table className="w-full text-left">

              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Employee</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Department</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Net Salary</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Payment Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredPayroll.map((emp) => (
                  <tr key={emp.id} className="hover:bg-gray-50 transition">

                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      {emp.name}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {emp.dept}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {emp.net}
                    </td>

                    <td className="px-6 py-4">
                      {getStatusBadge(emp.status)}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {emp.date}
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* SIDEBAR */}

        <div className="space-y-8">

          {/* QUICK ACTIONS */}

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">

            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Quick Actions
            </h2>

            <div className="space-y-3">

              {[
                { title: "Run Monthly Payroll", icon: FiDollarSign, path: "/payroll/run" },
                { title: "Manage Allowances", icon: FiTrendingUp, path: "/payroll/allowances" },
                { title: "Manage Deductions", icon: FiClock, path: "/payroll/deductions" },
                { title: "Generate Payslip", icon: FiFileText, path: "/payroll/payslips" },
              ].map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => navigate(action.path)}
                  className="w-full flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-orange-200 hover:bg-orange-50 transition group"
                >

                  <div className="flex items-center gap-3">

                    <div className="p-2 bg-gray-50 group-hover:bg-orange-100 text-gray-500 rounded-md">
                      <action.icon size={18} />
                    </div>

                    <p className="text-sm font-semibold text-gray-900">
                      {action.title}
                    </p>

                  </div>

                  <FiChevronRight className="text-gray-400 group-hover:text-orange-500" />

                </button>
              ))}

            </div>

          </div>


          {/* PAYROLL STATUS */}

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">

            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Payroll Status
            </h2>

            <div className="space-y-4 text-sm">

              <div className="flex justify-between">
                <span className="text-gray-600">Draft Payroll</span>
                <span className="font-semibold text-gray-900">8</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Pending Approval</span>
                <span className="font-semibold text-orange-600">5</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Approved Payroll</span>
                <span className="font-semibold text-green-600">12</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Paid Payroll</span>
                <span className="font-semibold text-green-700">95</span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default PayrollMain;