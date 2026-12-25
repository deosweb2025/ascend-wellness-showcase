import { User } from "lucide-react";
import {
  doctors,
  psychologists,
  peerMotivators,
  type TeamAssociate,
} from "@/data/team";

const TeamMember = ({ member }: { member: TeamAssociate }) => (
  <div className="flex flex-col overflow-hidden bg-secondary/20 rounded-2xl border border-secondary/50 shadow-sm transition-transform hover:-translate-y-1 h-full">
    <div className="w-full aspect-[235/268] bg-white overflow-hidden flex items-center justify-center">
      {member.photo ? (
        <img
          src={member.photo}
          alt={`${member.name} — ${member.role}`}
          width="238"
          height="268"
          className={`w-full h-full object-contain block ${
            member.cropScaleClass ?? ""
          }`}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-primary/10">
          <User className="w-16 h-16 text-primary/40" />
        </div>
      )}
    </div>
    <div className="p-5 flex flex-col items-center justify-center flex-grow text-center">
      <h4 className="font-medium text-foreground leading-tight mb-1">
        {member.name}
      </h4>
      <p className="text-xs font-medium text-primary mb-1">{member.role}</p>
      <p className="text-xs text-muted-foreground">{member.credentials}</p>
      {member.affiliation && (
        <p className="text-[11px] text-muted-foreground/90 mt-0.5">
          {member.affiliation}
        </p>
      )}
    </div>
  </div>
);

export const ExpertTeam = ({
  showMotivators = true,
}: {
  showMotivators?: boolean;
}) => {
  const neuropsychiatrists = doctors.filter(
    (d) => d.role === "Consultant Neuropsychiatrist"
  );
  const physicians = doctors.filter((d) => d.role === "General Physician");

  return (
    <div className="mb-10 space-y-10">
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl text-foreground">
          Our Expert Team
        </h2>
        <p className="text-muted-foreground mt-2">
          Dedicated professionals supporting your recovery journey
        </p>
      </div>

      {/* Psychiatrists */}
      <div>
        <h3 className="text-lg font-semibold text-primary mb-4 border-b border-primary/20 pb-2">
          Consultant Neuropsychiatrists
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {neuropsychiatrists.map((member) => (
            <TeamMember key={member.name} member={member} />
          ))}
        </div>
      </div>

      {/* Psychologists */}
      <div>
        <h3 className="text-lg font-semibold text-primary mb-4 border-b border-primary/20 pb-2">
          RCI Registered Clinical Psychologists
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {psychologists.map((member) => (
            <TeamMember key={member.name} member={member} />
          ))}
        </div>
      </div>

      {/* General Physician */}
      <div>
        <h3 className="text-lg font-semibold text-primary mb-4 border-b border-primary/20 pb-2">
          General Physician
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {physicians.map((member) => (
            <TeamMember key={member.name} member={member} />
          ))}
        </div>
      </div>

      {/* Peer motivators */}
      {showMotivators && (
        <div>
          <h3 className="text-lg font-semibold text-primary mb-4 border-b border-primary/20 pb-2">
            Peer Motivators
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {peerMotivators.map((member) => (
              <TeamMember key={member.name} member={member} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
