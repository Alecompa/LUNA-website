"use client";

import { useState } from "react";

const SHOWN = 12;

export default function PaperAuthors({ authors, lunaCollaboration }: { authors: string[]; lunaCollaboration: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const visibleAuthors = expanded ? authors : authors.slice(0, SHOWN);

  return (
    <div className="paper-authors">
      <span className="paper-author-names">{visibleAuthors.join(", ")}</span>
      {!expanded && authors.length > SHOWN && (
        <>
          {" "}
          <button type="button" onClick={() => setExpanded(true)}>
            and {authors.length - SHOWN} more
          </button>
        </>
      )}
      {lunaCollaboration && <span className="collab-name">(LUNA Collaboration)</span>}
    </div>
  );
}
