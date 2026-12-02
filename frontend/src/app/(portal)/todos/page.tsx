import type { Metadata } from "next";
import { TodosView } from "@/features/portal/components/TodosView";
import { PageHeader } from "@/shared/ui/PageHeader";

export const metadata: Metadata = {
  title: "업무 To-Do | 우리투자증권 현업 포털",
};

export default function TodosPage() {
  return (
    <>
      <PageHeader breadcrumbs={[{ label: "홈", href: "/dashboard" }, { label: "업무 To-Do" }]} title="업무 To-Do" />
      <TodosView />
    </>
  );
}
