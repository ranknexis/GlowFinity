"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin, Phone, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { deleteOrder, updateOrderStatus } from "@/app/actions/admin";
import { cn } from "@/lib/utils";

interface OrderRowProps {
  order: any;
  variant?: "table" | "card";
}

export default function OrderRow({ order, variant = "table" }: OrderRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleStatusUpdate = async (newStatus: string) => {
    setLoading(true);
    const res = await updateOrderStatus(order.id, newStatus);
    if (res.success) {
      toast.success(`Status updated to ${newStatus}`);
    } else {
      toast.error("Failed to update status");
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    setLoading(true);
    const res = await deleteOrder(order.id);
    if (res.success) {
      toast.success("Order deleted");
    } else {
      toast.error("Failed to delete order");
    }
    setLoading(false);
  };

  const statusColors: any = {
    PENDING: "bg-pink-50 text-pink-600",
    CONFIRMED: "bg-blue-50 text-blue-600",
    SHIPPED: "bg-purple-50 text-purple-600",
    COMPLETED: "bg-green-50 text-green-600",
    CANCELLED: "bg-red-50 text-red-600",
  };

  const StatusBadge = () => (
    <span className={cn(
      "px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-all",
      statusColors[order.status] || "bg-gray-50 text-gray-400 border-gray-100"
    )}>
      {order.status}
    </span>
  );

  const OrderDetails = () => (
    <div className="py-6 space-y-8">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
             <div className="flex items-center gap-2">
                <div className="w-1 h-3 bg-pink-600 rounded-full" />
                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Logistics</h4>
             </div>
             <div className="bg-white p-5 rounded-2xl border border-pink-100/50 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                   <Phone className="w-3.5 h-3.5 text-pink-600" />
                   <span className="font-bold text-sm text-gray-900">{order.customerPhone}</span>
                </div>
                <div className="flex items-start gap-3">
                   <MapPin className="w-3.5 h-3.5 text-pink-600 mt-0.5" />
                   <span className="text-gray-700 text-xs font-medium leading-relaxed">{order.address}</span>
                </div>
             </div>
          </div>

          <div className="space-y-4">
             <div className="flex items-center gap-2">
                <div className="w-1 h-3 bg-blue-600 rounded-full" />
                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Actions</h4>
             </div>
             <div className="flex flex-wrap gap-2">
                {(["CONFIRMED", "SHIPPED", "COMPLETED", "CANCELLED"] as const).map(status => (
                  <button
                    key={status}
                    disabled={loading || order.status === status}
                    onClick={(e) => { e.stopPropagation(); handleStatusUpdate(status); }}
                    className={cn(
                      "px-4 py-2.5 rounded-xl border text-[10px] font-black transition-all",
                      order.status === status 
                        ? "bg-gray-50 border-gray-100 text-gray-400"
                        : "bg-white border-pink-100 text-pink-600 hover:bg-pink-600 hover:text-white"
                    )}
                  >
                    {status}
                  </button>
                ))}
             </div>
          </div>
       </div>

       <div className="pt-6 border-t border-pink-100/30 flex justify-end">
          <button
            disabled={loading}
            onClick={(e) => { e.stopPropagation(); handleDelete(); }}
            className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-xl text-[10px] font-black hover:bg-red-600 hover:text-white transition-all border border-red-100"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete Order
          </button>
       </div>
    </div>
  );

  if (variant === "card") {
    return (
      <div className="p-5 bg-white space-y-4">
        <div 
          className="flex items-start justify-between cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <p className="font-black text-gray-900 text-sm">{order.customerName}</p>
              <StatusBadge />
            </div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              {order.quantity}x {order.productName} • {order.totalPrice} BDT
            </p>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            className="p-1.5 bg-gray-50 rounded-lg text-gray-400"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <OrderDetails />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <>
      <tr 
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          "cursor-pointer hover:bg-rose-50/30 transition-all group",
          isExpanded ? "bg-rose-50/50" : ""
        )}
      >
        <td className="px-8 py-6">
          <p className="font-extrabold text-gray-900 text-sm mb-0.5">{order.customerName}</p>
          <div className="flex items-center gap-1.5 opacity-60">
             <Phone className="w-3 h-3 text-pink-600" />
             <p className="text-[10px] font-black tracking-wider">{order.customerPhone}</p>
          </div>
        </td>
        <td className="px-8 py-6">
          <p className="text-sm font-bold text-gray-800 mb-0.5">{order.productName}</p>
          <p className="text-[10px] font-black uppercase text-gray-400">{order.quantity} units</p>
        </td>
        <td className="px-8 py-6">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
            {new Date(order.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </p>
          <p className="text-[10px] font-medium text-gray-400 mt-0.5">
            {new Date(order.createdAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
          </p>
        </td>
        <td className="px-8 py-6">
          <StatusBadge />
        </td>
        <td className="px-8 py-6">
          <p className="font-black text-gray-900 text-sm tracking-tight">{order.totalPrice} BDT</p>
          <p className="text-[9px] font-bold text-green-600 uppercase">COD</p>
        </td>
        <td className="px-8 py-6 text-right">
          <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-white transition-colors">
            <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform duration-500", isExpanded ? "rotate-180" : "")} />
          </div>
        </td>
      </tr>
      <AnimatePresence>
        {isExpanded && (
          <tr>
            <td colSpan={6} className="px-8 py-0 border-none bg-rose-50/20">
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="border-t border-pink-100/30">
                  <OrderDetails />
                </div>
              </motion.div>
            </td>
          </tr>
        )}
      </AnimatePresence>
    </>
  );
}
