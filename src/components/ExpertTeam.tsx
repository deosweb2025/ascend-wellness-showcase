import { User } from "lucide-react";

import drSuparna from "@/assets/Rehabilitation/Dr. Suparna Roy Chatterjee2.jpeg";
import drArunangshu from "@/assets/Rehabilitation/Dr. Arunangshu Poddar2.jpeg";
import drShiladitya from "@/assets/Rehabilitation/Dr. Shiladitya Mukherjee2.jpeg";

import msPallavi from "@/assets/Rehabilitation/Ms. Pallavi Majumder2.jpeg";
import msSucheta from "@/assets/Rehabilitation/Ms. Sucheta Chowdhury2.jpeg";
import msBipasa from "@/assets/Rehabilitation/Ms. Bipasa Mondal2.jpeg";

import drNKMondal from "@/assets/Rehabilitation/Dr. N. K. Mondal2.jpeg";

import parvez from "@/assets/Parvez Ahemd1.jpeg";
import pushpal from "@/assets/Pushpal Biswas2.jpeg";
import subha from "@/assets/Subha Ghosh3.jpeg";

const TeamMember = ({ name, role, photo }: { name: string; role: string; photo?: string }) => (
  <div className="flex flex-col overflow-hidden bg-secondary/20 rounded-2xl border border-secondary/50 shadow-sm transition-transform hover:-translate-y-1 h-full">
    <div className="w-full bg-primary/10 flex items-center justify-center">
      {photo ? (
        <img
          src={photo}
          alt={name}
          width="238"
          height="268"
          className="w-full h-auto block"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="w-full aspect-[3/4] flex items-center justify-center">
          <User className="w-16 h-16 text-primary/40" />
        </div>
      )}
    </div>
    <div className="p-5 flex flex-col items-center justify-center flex-grow">
      <h4 className="font-medium text-foreground text-center leading-tight mb-1">{name}</h4>
      <p className="text-sm text-muted-foreground text-center">{role}</p>
    </div>
  </div>
);

export const ExpertTeam = ({ showMotivators = true }: { showMotivators?: boolean }) => {
  return (
    <div className="mb-10 space-y-10">
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl text-foreground">Our Expert Team</h2>
        <p className="text-muted-foreground mt-2">Dedicated professionals supporting your recovery journey</p>
      </div>

      {/* 1st row: 3 psychiatrists */}
      <div>
        <h3 className="text-lg font-semibold text-primary mb-4 border-b border-primary/20 pb-2">Psychiatrists</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <TeamMember name="Dr. Suparna Roy Chatterjee" role="MD (Psychiatry)" photo={drSuparna} />
          <TeamMember name="Dr. Arunangshu Poddar" role="MD (Psychiatry)" photo={drArunangshu} />
          <TeamMember name="Dr. Shiladitya Mukherjee" role="MD (Psychiatry)" photo={drShiladitya} />
        </div>
      </div>

      {/* 2nd row: 3 psychologists */}
      <div>
        <h3 className="text-lg font-semibold text-primary mb-4 border-b border-primary/20 pb-2">Psychologists</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <TeamMember name="Ms. Pallavi Majumder" role="M.Phil in Clinical Psychology" photo={msPallavi} />
          <TeamMember name="Ms. Sucheta Chowdhury" role="M.Phil in Clinical Psychology" photo={msSucheta} />
          <TeamMember name="Ms. Bipasa Mondal" role="M.Phil in Clinical Psychology" photo={msBipasa} />
        </div>
      </div>

      {/* 3rd row: 1 General Physician */}
      <div>
        <h3 className="text-lg font-semibold text-primary mb-4 border-b border-primary/20 pb-2">General Physician</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <TeamMember name="Dr. N. K. Mondal" role="M.B.B.S (General Physician)" photo={drNKMondal} />
        </div>
      </div>

      {/* 4th row: 3 peer motivators */}
      {showMotivators && (
        <div>
          <h3 className="text-lg font-semibold text-primary mb-4 border-b border-primary/20 pb-2">Peer Motivators</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <TeamMember name="Parvez Ahmed" role="35+ Years of Collective Experience" photo={parvez} />
            <TeamMember name="Pushpal Biswas" role="23+ Years of Collective Experience" photo={pushpal} />
            <TeamMember name="Subha Ghosh" role="17+ Years of Collective Experience" photo={subha} />
          </div>
        </div>
      )}
    </div>
  );
};
