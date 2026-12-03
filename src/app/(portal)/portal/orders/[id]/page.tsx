"use client";
import { useParams } from "next/navigation";
import { OrderDetailView } from "@/components/order-view";

export default function Page() {
  const { id } = useParams<{ id: string }>();
  return <OrderDetailView id={id} base="/portal" />;
}
