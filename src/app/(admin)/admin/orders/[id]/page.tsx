"use client";
import { useParams } from "next/navigation";
import { OrderDetailView } from "@/components/order-view";

export default function AdminOrderDetail() {
  const { id } = useParams<{ id: string }>();
  return <OrderDetailView id={id} base="/admin" />;
}
