"use client";
import { useState } from "react";

export default function HrDemoPage() {
  const [activeTab, setActiveTab] = useState("attendance");
  const [toast, setToast] = useState("");

  const [employees, setEmployees] = useState([
    { id: "EMP-101", name: "أحمد محمود", dept: "المالية", salary: 12000, status: "حاضر", time: "08:55 ص", leaves: 14 },
    { id: "EMP-102", name: "سارة خالد", dept: "الموارد البشرية", salary: 10500, status: "حاضر", time: "09:02 ص", leaves: 18 },
    { id: "EMP-103", name: "محمد علي", dept: "المبيعات", salary: 9000, status: "إجازة", time: "-", leaves: 10 },
    { id: "EMP-104", name: "نورهان طارق", dept: "التسويق", salary: 11000, status: "حاضر", time: "08:50 ص", leaves: 21 },
  ]);

  const [leaveRequests, setLeaveRequests] = useState([
    { id: 1, empName: "محمد علي", type: "إجازة اعتيادية", days: 2, date: "2026-12-20", status: "قيد المراجعة" },
    { id: 2, empName: "أحمد محمود", type: "إجازة عارضة", days: 1, date: "2026-12-22", status: "مقبولة" },
  ]);

  const [newName, setNewName] = useState("");
  const [newDept, setNewDept] = useState("");
  const [newSalary, setNewSalary] = useState("");

  const showNotice = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!newName || !newDept || !newSalary) return;
    const newEmp = {
      id: `EMP-${101 + employees.length}`,
      name: newName,
      dept: newDept,
      salary: Number(newSalary),
      status: "حاضر",
      time: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
      leaves: 21,
    };
    setEmployees([...employees, newEmp]);
    setNewName("");
    setNewDept("");
    setNewSalary("");
    showNotice("تم إضافة الموظف ومزامنة البيانات مع Google Sheets بنجاح!");
  };

  const handleLeaveAction = (id, newStatus) => {
    setLeaveRequests(leaveRequests.map((req) => (req.id === id ? { ...req, status: newStatus } : req)));
    showNotice(`تم تحديث حالة الطلب إلى: ${newStatus}`);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-6 flex flex-wrap justify-between items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                نموذج تجريبي تفاعلي (Live Demo)
              </span>
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold px-3 py-1 rounded-full">
                ● متصل بـ Google Sheets API
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-3">
              نظام إدارة الموارد البشرية (HR System)
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              واجهة سحابية سريعة وآمنة 100% — قابلة للتخصيص بالكامل حسب لائحة شركتك
            </p>
          </div>
          <div className="bg-slate-900 text-white px-5 py-3 rounded-xl text-sm">
            <p className="text-slate-400 text-xs">حساب الدخول الحالي</p>
            <p className="font-bold">مدير الموارد البشرية (Admin)</p>
          </div>
        </div>

        {toast && (
          <div className="mb-6 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-md text-sm font-semibold">
            ✓ {toast}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-semibold">إجمالي الموظفين</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{employees.length}</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-semibold">الحضور اليوم</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">
              {employees.filter((e) => e.status === "حاضر").length}
            </p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-semibold">طلبات إجازة معلقة</p>
            <p className="text-2xl font-bold text-amber-600 mt-1">
              {leaveRequests.filter((r) => r.status === "قيد المراجعة").length}
            </p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-semibold">إجمالي الرواتب الشهرية</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">
              {employees.reduce((sum, e) => sum + e.salary, 0).toLocaleString()} ج.م
            </p>
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab("attendance")}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${
              activeTab === "attendance" ? "bg-blue-600 text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            1. الموظفين والحضور اليومي
          </button>
          <button
            onClick={() => setActiveTab("leaves")}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${
              activeTab === "leaves" ? "bg-blue-600 text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            2. إدارة الإجازات
          </button>
          <button
            onClick={() => setActiveTab("payroll")}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${
              activeTab === "payroll" ? "bg-blue-600 text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            3. مسير الرواتب (Payroll)
          </button>
        </div>

        {activeTab === "attendance" && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-base font-bold mb-4">إضافة موظف جديد (تجربة الإدخال المباشر)</h2>
              <form onSubmit={handleAddEmployee} className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <input
                  type="text"
                  placeholder="اسم الموظف بالكامل"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder="القسم (مثال: مبيعات)"
                  value={newDept}
                  onChange={(e) => setNewDept(e.target.value)}
                  className="border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                />
                <input
                  type="number"
                  placeholder="الراتب الأساسي"
                  value={newSalary}
                  onChange={(e) => setNewSalary(e.target.value)}
                  className="border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl px-5 py-2.5 text-sm transition"
                >
                  + حفظ في الشيت
                </button>
              </form>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead className="bg-slate-100 text-slate-600 font-bold">
                    <tr>
                      <th className="p-4">الكود</th>
                      <th className="p-4">الموظف</th>
                      <th className="p-4">القسم</th>
                      <th className="p-4">الحالة اليوم</th>
                      <th className="p-4">وقت الحضور</th>
                      <th className="p-4">رصيد الإجازات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {employees.map((emp) => (
                      <tr key={emp.id} className="hover:bg-slate-50">
                        <td className="p-4 font-mono text-xs text-slate-500">{emp.id}</td>
                        <td className="p-4 font-bold">{emp.name}</td>
                        <td className="p-4 text-slate-600">{emp.dept}</td>
                        <td className="p-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold ${
                              emp.status === "حاضر" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                            }`}
                          >
                            {emp.status}
                          </span>
                        </td>
                        <td className="p-4 text-slate-600">{emp.time}</td>
                        <td className="p-4 font-semibold">{emp.leaves} يوم</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "leaves" && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <h2 className="font-bold">طلبات الإجازات الواردة من الموظفين</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-sm">
                <thead className="bg-slate-100 text-slate-600 font-bold">
                  <tr>
                    <th className="p-4">الموظف</th>
                    <th className="p-4">نوع الإجازة</th>
                    <th className="p-4">المدة</th>
                    <th className="p-4">التاريخ</th>
                    <th className="p-4">الحالة</th>
                    <th className="p-4">إجراء سريع</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {leaveRequests.map((req) => (
                    <tr key={req.id}>
                      <td className="p-4 font-bold">{req.empName}</td>
                      <td className="p-4">{req.type}</td>
                      <td className="p-4">{req.days} يوم</td>
                      <td className="p-4 text-slate-500">{req.date}</td>
                      <td className="p-4 font-semibold">{req.status}</td>
                      <td className="p-4 flex gap-2">
                        <button
                          onClick={() => handleLeaveAction(req.id, "مقبولة")}
                          className="bg-emerald-600 text-white px-3 py-1 rounded-lg text-xs font-bold"
                        >
                          قبول
                        </button>
                        <button
                          onClick={() => handleLeaveAction(req.id, "مرفوضة")}
                          className="bg-rose-600 text-white px-3 py-1 rounded-lg text-xs font-bold"
                        >
                          رفض
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "payroll" && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h2 className="font-bold">كشف الرواتب التلقائي (الشهر الحالي)</h2>
              <button
                onClick={() => showNotice("تم تصدير كشف المرتبات إلى شيت جوجل بنجاح!")}
                className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold"
              >
                تصدير إلى Google Sheets
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-sm">
                <thead className="bg-slate-100 text-slate-600 font-bold">
                  <tr>
                    <th className="p-4">الموظف</th>
                    <th className="p-4">الأساسي</th>
                    <th className="p-4">بدلات (10%)</th>
                    <th className="p-4">خصومات</th>
                    <th className="p-4">صافي المستحق</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {employees.map((emp) => {
                    const allowance = Math.round(emp.salary * 0.1);
                    const net = emp.salary + allowance;
                    return (
                      <tr key={emp.id}>
                        <td className="p-4 font-bold">{emp.name}</td>
                        <td className="p-4">{emp.salary.toLocaleString()} ج.م</td>
                        <td className="p-4 text-emerald-600">+{allowance.toLocaleString()} ج.م</td>
                        <td className="p-4 text-slate-400">0 ج.م</td>
                        <td className="p-4 font-bold text-blue-700">{net.toLocaleString()} ج.م</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
