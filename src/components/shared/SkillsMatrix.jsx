import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { skillProofs, skillsMatrix } from '../../data/portfolioData';

export default function SkillsMatrix() {
  const [selectedProofId, setSelectedProofId] = useState(null);
  const [selectedSkillName, setSelectedSkillName] = useState('PyTorch');

  const proofsById = useMemo(
    () => Object.fromEntries(skillProofs.map((proof) => [proof.id, proof])),
    []
  );

  const allSkills = useMemo(
    () => skillsMatrix.flatMap((group) => group.skills),
    []
  );

  const selectedProof = selectedProofId ? proofsById[selectedProofId] : null;
  const selectedSkill = selectedSkillName
    ? allSkills.find((skill) => skill.name === selectedSkillName) || null
    : null;

  const highlightedSkillsForProof = useMemo(() => {
    if (!selectedProofId) return [];
    return allSkills.filter((skill) => skill.proofs.includes(selectedProofId));
  }, [allSkills, selectedProofId]);

  const handleSelectProof = (proofId) => {
    if (proofId === null || selectedProofId === proofId) {
      setSelectedProofId(null);
      return;
    }
    setSelectedProofId(proofId);
    setSelectedSkillName(null);
  };

  const handleSelectSkill = (skillName) => {
    if (selectedSkillName === skillName) {
      setSelectedSkillName(null);
      return;
    }
    setSelectedSkillName(skillName);
    setSelectedProofId(null);
  };

  const handleClear = () => {
    setSelectedProofId(null);
    setSelectedSkillName(null);
  };

  return (
    <section
      aria-labelledby="skills-heading"
      className="bg-surface-container dark:bg-dark-surface-container rounded-panel sm:rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md sm:gap-gutter-lg"
    >
      {/* Header + Legend */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm sm:gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2
            id="skills-heading"
            className="font-headline text-headline-md text-on-surface dark:text-dark-on-surface"
          >
            Technical Skills Matrix
          </h2>
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
            Filter by shipped work or select any skill to inspect where it was used in production and research.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-gutter-md text-label-sm font-label text-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
          aria-label="Skill tier legend"
        >
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full bg-primary-container dark:bg-dark-primary-container ring-1 ring-primary/35 dark:ring-dark-primary/45"
              aria-hidden="true"
            />
            Core / Shipped
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full bg-surface-container-high dark:bg-dark-surface-container-high ring-1 ring-on-surface-variant/30 dark:ring-dark-on-surface-variant/30"
              aria-hidden="true"
            />
            Applied
          </span>
        </div>
      </div>

      {/* Shipped Proof Filter Strip */}
      <div
        role="group"
        aria-label="Filter skills by shipped project or experience"
        className="flex flex-wrap items-center gap-2 pb-gutter-md border-b border-on-surface/[0.12] dark:border-dark-on-surface/[0.14]"
      >
        <button
          type="button"
          aria-pressed={selectedProofId === null}
          onClick={() => handleSelectProof(null)}
          className={`inline-flex items-center min-h-[36px] px-3.5 py-1.5 rounded-full font-label text-label-sm transition-colors duration-state-change ease-state-change ${
            selectedProofId === null
              ? 'bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary'
              : 'bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high'
          }`}
        >
          All Shipped Work
        </button>

        {skillProofs.map((proof) => {
          const isActive = selectedProofId === proof.id;
          return (
            <button
              key={proof.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleSelectProof(proof.id)}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-full font-label text-label-sm transition-colors duration-state-change ease-state-change ${
                isActive
                  ? 'bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary'
                  : 'bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high'
              }`}
            >
              <span>{proof.name}</span>
              <span className="hidden sm:inline font-mono text-[11px] tabular-nums opacity-75">
                {proof.metric}
              </span>
            </button>
          );
        })}
      </div>

      {/* 4-Category Capability Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
        {skillsMatrix.map((group) => {
          const matchCount = selectedProofId
            ? group.skills.filter((skill) => skill.proofs.includes(selectedProofId)).length
            : group.skills.length;

          return (
            <div
              key={group.id}
              className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-lg p-gutter-lg flex flex-col gap-3.5"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-title text-title-md text-primary dark:text-dark-primary">
                  {group.category}
                </h3>
                <span className="font-mono text-label-sm tabular-nums text-on-surface-variant dark:text-dark-on-surface-variant">
                  {matchCount}/{group.skills.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const isMatch = !selectedProofId || skill.proofs.includes(selectedProofId);
                  const isSelected = selectedSkillName === skill.name;

                  let chipTone =
                    'bg-surface-container dark:bg-dark-surface-container text-on-surface dark:text-dark-on-surface hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high';
                  if (isSelected) {
                    chipTone =
                      'bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary';
                  } else if (skill.core) {
                    chipTone =
                      'bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container hover:bg-secondary-container dark:hover:bg-dark-secondary-container';
                  }

                  return (
                    <button
                      key={skill.name}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectSkill(skill.name)}
                      className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-full font-label text-label-sm transition-all duration-state-change ease-state-change ${chipTone} ${
                        isMatch ? 'opacity-100' : 'opacity-30'
                      }`}
                    >
                      <span>{skill.name}</span>
                      <span
                        className="font-mono text-[11px] tabular-nums opacity-70"
                        aria-label={`${skill.proofs.length} shipped ${
                          skill.proofs.length === 1 ? 'proof' : 'proofs'
                        }`}
                      >
                        {skill.proofs.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline Evidence Drawer */}
      <div
        aria-live="polite"
        className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-lg p-gutter-md sm:p-gutter-lg border border-on-surface/[0.08] dark:border-dark-on-surface/[0.10]"
      >
        {selectedProof ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-title text-title-md text-on-surface dark:text-dark-on-surface">
                  {selectedProof.name}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container font-mono text-label-sm tabular-nums">
                  {selectedProof.metric}
                </span>
                <span className="font-mono text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {highlightedSkillsForProof.length} matching skills
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                {selectedProof.note}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {selectedProof.to ? (
                <Link
                  to={selectedProof.to}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary hover:opacity-90 font-label text-label-sm transition-opacity duration-state-change ease-state-change"
                >
                  <span>Case Study</span>
                  <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                    arrow_outward
                  </span>
                </Link>
              ) : (
                <a
                  href={selectedProof.href}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container hover:bg-secondary-container dark:hover:bg-dark-secondary-container font-label text-label-sm transition-colors duration-state-change ease-state-change"
                >
                  <span>View Section</span>
                  <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                    arrow_upward
                  </span>
                </a>
              )}
            </div>
          </div>
        ) : selectedSkill ? (
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-title text-title-md text-on-surface dark:text-dark-on-surface">
                  {selectedSkill.name}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container dark:bg-dark-surface-container text-on-surface-variant dark:text-dark-on-surface-variant font-mono text-label-sm tabular-nums">
                  {selectedSkill.core ? 'Core Production Stack' : 'Applied Stack'} ·{' '}
                  {selectedSkill.proofs.length} shipped{' '}
                  {selectedSkill.proofs.length === 1 ? 'proof' : 'proofs'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClear}
                className="font-label text-label-sm text-primary dark:text-dark-primary hover:underline"
              >
                Clear
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {selectedSkill.proofs.map((proofId) => {
                const proof = proofsById[proofId];
                if (!proof) return null;

                const cardBody = (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-title text-label-lg text-on-surface dark:text-dark-on-surface group-hover:text-primary dark:group-hover:text-dark-primary transition-colors duration-state-change ease-state-change">
                        {proof.name}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-label-sm tabular-nums text-primary dark:text-dark-primary shrink-0">
                        <span>{proof.metric}</span>
                        <span className="material-symbols-rounded text-[15px]" aria-hidden="true">
                          {proof.to ? 'arrow_outward' : 'arrow_upward'}
                        </span>
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant leading-snug">
                      {proof.note}
                    </p>
                  </>
                );

                const cardClass =
                  'group rounded-md p-3.5 flex flex-col justify-between gap-1.5 bg-surface-container-low dark:bg-dark-surface-container-low hover:bg-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change ease-state-change';

                return proof.to ? (
                  <Link key={proof.id} to={proof.to} className={cardClass}>
                    {cardBody}
                  </Link>
                ) : (
                  <a key={proof.id} href={proof.href} className={cardClass}>
                    {cardBody}
                  </a>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Select any skill chip or shipped project above to inspect concrete outcomes.</span>
            <span className="font-mono text-label-sm tabular-nums">
              {allSkills.length} skills · {skillProofs.length} verified works
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
