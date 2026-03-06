"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createOrder(formData: FormData) {
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const address = formData.get("address") as string;
    const quantity = parseInt(formData.get("quantity") as string);
    const totalPrice = parseFloat(formData.get("totalPrice") as string);

    try {
        const order = await prisma.order.create({
            data: {
                customerName: name,
                customerPhone: phone,
                address: address,
                quantity: quantity,
                totalPrice: totalPrice,
                status: "PENDING",
            },
        });

        return { success: true, orderId: order.id };
    } catch (error) {
        console.error("Order creation error:", error);
        return { success: false, error: "Failed to create order" };
    } finally {
        revalidatePath("/admin");
    }
}
