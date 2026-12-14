import React from "react";
import GradeSummary from "./GradeSummary";
import TermSelect from "./TermSelect";
import ScoreBreakDown from "./ScoreBreakDown";
import StudentNav from "./StudentNav";

const GradeHeader = () => {
  return (
    <div>
      <StudentNav />
      <TermSelect />
      <GradeSummary />
      <ScoreBreakDown />
    </div>
  );
};

export default GradeHeader;
