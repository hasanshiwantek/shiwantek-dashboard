import React, { useState } from "react";
import { X, Eye, EyeOff, ChevronDown, ChevronUp } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../store/authSlice";

const pageAccessOptions = [
  {
    page: "Home",
    tabs: ["All", "Delivered", "Intransit", "Delayed", "Cancel", "Partial", "Refunded"]
  },
  {
    page: "Order",
    tabs: ["Order",
      "Invoice",
      "Customer",
      "Vendor",
      "Total price & Profit"]
  },

];

const CreateUserModal = ({ onClose }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [expandedPages, setExpandedPages] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "2",
    pageAccess: {},
  });
  const [errors, setErrors] = useState({});
    const dispatch = useDispatch();
      const { user } = useSelector((state) => state.auth);
        const roles = user?.roles

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Min 6 characters";
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!formData.role) newErrors.role = "Role is required";
    if (Object.keys(formData.pageAccess).length === 0) {
      newErrors.pageAccess = "Select at least one page access";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleSubmit = (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  // Format page access for API - only selected tabs
  const pageAccessArray = [];
  Object.entries(formData.pageAccess).forEach(([page, tabs]) => {
    if (tabs && tabs.length > 0) {
      tabs.forEach((tab) => {
        pageAccessArray.push(tab);
      });
    }
  });

  const payload = {
    name: formData.name,
    email: formData.email,
    password: formData.password,
    password_confirmation: formData.confirmPassword,
    role_id: Number(formData.role),
    page_name: pageAccessArray,
  };
  const result = dispatch(register(payload));

  if (register.fulfilled.match(result)) {
    toast.success("User created successfully", {
      style: {
        fontSize: "12px",
        fontWeight: "bold",
      },
    });
    reset();
    onClose();
    dispatch(fetchUsers());
  }
};


  const togglePageExpansion = (page) => {
    setExpandedPages(prev => ({
      ...prev,
      [page]: !prev[page]
    }));
  };

  const toggleTab = (page, tab) => {
    const currentTabs = formData.pageAccess[page] || [];
    const newTabs = currentTabs.includes(tab)
      ? currentTabs.filter(t => t !== tab)
      : [...currentTabs, tab];

    const newPageAccess = { ...formData.pageAccess };
    if (newTabs.length === 0) {
      delete newPageAccess[page];
    } else {
      newPageAccess[page] = newTabs;
    }

    setFormData({ ...formData, pageAccess: newPageAccess });
  };

  const selectAllTabs = (page, tabs) => {
    const currentTabs = formData.pageAccess[page] || [];
    const allSelected = tabs.every(tab => currentTabs.includes(tab));

    const newPageAccess = { ...formData.pageAccess };
    if (allSelected) {
      delete newPageAccess[page];
    } else {
      newPageAccess[page] = tabs;
    }

    setFormData({ ...formData, pageAccess: newPageAccess });
  };

  const isPageSelected = (page) => {
    return formData.pageAccess[page] && formData.pageAccess[page].length > 0;
  };

  const areAllTabsSelected = (page, tabs) => {
    const currentTabs = formData.pageAccess[page] || [];
    return tabs.every(tab => currentTabs.includes(tab));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl p-6 shadow-lg relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>

        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Create new user
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Fill in the details below to create a new user account.
        </p>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600 font-medium">Name</label>
              <input
                type="text"
                placeholder="e.g. John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full mt-1 p-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${errors.name ? "border-red-400" : "border-gray-200"
                  }`}
              />
              <p className="text-xs text-red-500 min-h-[16px] mt-1">
                {errors.name || " "}
              </p>
            </div>

            <div>
              <label className="text-sm text-gray-600 font-medium">Email</label>
              <input
                type="email"
                placeholder="e.g. example@gmail.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full mt-1 p-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${errors.email ? "border-red-400" : "border-gray-200"
                  }`}
              />
              <p className="text-xs text-red-500 min-h-[16px] mt-1">
                {errors.email || " "}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600 font-medium">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter secure password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={`w-full mt-1 p-2 pr-10 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${errors.password ? "border-red-400" : "border-gray-200"
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="text-xs text-red-500 min-h-[16px] mt-1">
                {errors.password || " "}
              </p>
            </div>

            <div>
              <label className="text-sm text-gray-600 font-medium">
                Confirm password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className={`w-full mt-1 p-2 pr-10 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${errors.confirmPassword ? "border-red-400" : "border-gray-200"
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="text-xs text-red-500 min-h-[16px] mt-1">
                {errors.confirmPassword || " "}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="text-sm text-gray-600 font-medium">
                Select role
              </label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className={`w-full mt-1 p-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${errors.role ? "border-red-400" : "border-gray-200"
                  }`}
              >
              {roles?.map((role) => (
    <option key={role.id} value={role.id}>
      {role.name}
    </option>
  ))}
              </select>
              <p className="text-xs text-red-500 min-h-[16px] mt-1">
                {errors.role || " "}
              </p>
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-600 font-medium mb-2 block">
              Page access
            </label>

            <div className="border border-gray-200 rounded-lg overflow-hidden">
              {pageAccessOptions.map((item, index) => {
                const isExpanded = expandedPages[item.page];
                const selected = isPageSelected(item.page);
                const allSelected = areAllTabsSelected(item.page, item.tabs);

                return (
                  <div
                    key={item.page}
                    className={`${index !== 0 ? "border-t border-gray-200" : ""}`}
                  >
                    <div
                      className={`flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 ${selected ? "bg-indigo-50" : ""
                        }`}
                      onClick={() => togglePageExpansion(item.page)}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-700">
                          {item.page}
                        </span>
                        {selected && (
                          <span className="text-xs bg-indigo-600 text-white px-2 py-0.5 rounded-full">
                            {formData.pageAccess[item.page]?.length || 0} selected
                          </span>
                        )}
                      </div>
                      {isExpanded ? (
                        <ChevronUp size={18} className="text-gray-400" />
                      ) : (
                        <ChevronDown size={18} className="text-gray-400" />
                      )}
                    </div>

                    {isExpanded && (
                      <div className="p-3 bg-gray-50 border-t border-gray-200">
                        <div className="mb-2">
                          <button
                            type="button"
                            onClick={() => selectAllTabs(item.page, item.tabs)}
                            className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                          >
                            {allSelected ? "Deselect all" : "Select all"}
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {item.tabs.map((tab) => {
                            const isTabSelected = formData.pageAccess[item.page]?.includes(tab);
                            return (
                              <label
                                key={tab}
                                className={`text-xs px-3 py-1.5 rounded-lg border cursor-pointer transition ${isTabSelected
                                    ? "bg-indigo-600 text-white border-indigo-600"
                                    : "text-gray-700 border-gray-300 hover:bg-white"
                                  }`}
                              >
                                <input
                                  type="checkbox"
                                  className="hidden"
                                  checked={isTabSelected}
                                  onChange={() => toggleTab(item.page, tab)}
                                />
                                {tab}
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-red-500 min-h-[16px] mt-1">
              {errors.pageAccess || " "}
            </p>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700"
          >
            Create user
          </button>
        </div>
      </div>
    </div>
  );
};

// Demo wrapper
export default function App() {
  const [showModal, setShowModal] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      {!showModal && (
        <button
          onClick={() => setShowModal(true)}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg"
        >
          Open Create User Modal
        </button>
      )}
      {showModal && <CreateUserModal onClose={() => setShowModal(false)} />}
    </div>
  );
}