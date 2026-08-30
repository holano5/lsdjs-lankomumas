import { getMembers } from "@/lib/actions/members";
import AddMemberForm from "./AddMemberForm";
import MemberRow from "./MemberRow";

export default async function MembersPage() {
  const members = await getMembers();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-neutral-900">Nariai</h1>
        <p className="mt-1 text-sm text-neutral-500">Pridėkite, redaguokite ar pašalinkite klubo narius.</p>
      </div>

      <div className="rounded-lg border border-neutral-200 p-4">
        <AddMemberForm />
      </div>

      <div className="rounded-lg border border-neutral-200">
        {members.length === 0 ? (
          <p className="p-4 text-sm text-neutral-500">Narių dar nėra. Pridėkite pirmąjį aukščiau.</p>
        ) : (
          <div className="divide-y divide-neutral-100 px-4">
            {members.map((member) => (
              <MemberRow key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
