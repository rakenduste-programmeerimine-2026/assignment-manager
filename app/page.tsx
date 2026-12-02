import { AssignmentForm } from "@/components/assignment-form";
import { AssignmentList } from "@/components/assignment-list";
import { getAssignments } from "@/lib/assignments";

export default async function Home() {
  const assignments = await getAssignments();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Minu tööd</h1>
        <p className="mt-1 text-muted">Siin on näha, mis on järgmisena vaja valmis saada.</p>
      </div>

      <AssignmentForm />
      <AssignmentList assignments={assignments} />
    </div>
  );
}
