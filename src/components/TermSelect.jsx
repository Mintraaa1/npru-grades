import React from "react";

const TermSelect = () => {
  return (
    <div className="">
      <label className="block">
        <h2 className="text-lg font-bold text-gray-900">ภาคเรียน</h2>
        <span className="sr-only">เลือกภาคเรียน</span>
        <select
          className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm outline-none focus:border-blue-500"
          defaultValue="1/2568"
        >
          <option value="1/2568">1/2569</option>
          <option value="2/2568">2/2569</option>
          <option value="1/2569">1/2570</option>
        </select>
      </label>
    </div>
  );
};

export default TermSelect;
