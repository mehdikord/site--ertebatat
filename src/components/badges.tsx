import { Badge } from "./ui";
import { stages, qStatusLabel, oStatusLabel, iStatusLabel, type QStatus, type OStatus, type Invoice } from "@/data/ops";
import { stageTone } from "./ui";

export const StageBadge = ({ stage }: { stage: number }) => <Badge tone={stageTone(stage)}>{stages[stage].title}</Badge>;
export const QBadge = ({ s }: { s: QStatus }) => <Badge tone={s === "approved" ? "sage" : s === "rejected" ? "clay" : s === "pending" ? "bronze" : "neutral"}>{qStatusLabel[s]}</Badge>;
export const OBadge = ({ s }: { s: OStatus }) => <Badge tone={s === "delivered" ? "sage" : s === "shipping" ? "bronze" : "sand"}>{oStatusLabel[s]}</Badge>;
export const IBadge = ({ s }: { s: Invoice["status"] }) => <Badge tone={s === "paid" ? "sage" : s === "partial" ? "bronze" : "sand"}>{iStatusLabel[s]}</Badge>;
