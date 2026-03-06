"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateOrderStatus(orderId: string, status: string) {
    try {
        await prisma.order.update({
            where: { id: orderId },
            data: { status },
        });
        revalidatePath("/admin");
        return { success: true };
    } catch (error) {
        console.error("Order update error:", error);
        return { success: false, error: "Failed to update status" };
    }
}

export async function deleteOrder(orderId: string) {
    try {
        await prisma.order.delete({
            where: { id: orderId },
        });
        revalidatePath("/admin");
        return { success: true };
    } catch (error) {
        console.error("Order deletion error:", error);
        return { success: false, error: "Failed to delete order" };
    }
}
