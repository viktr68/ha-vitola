// Who can edit (SPEC §3a), as the panel reads it from `vitola/data`. The server decides; this only hides.

export interface Access {
  read_only: boolean;
  admin: boolean;
}

/** Read-only for what the household shares; an older server that says nothing means no. */
export const isReadOnly = (access: Access | undefined): boolean => !!access?.read_only;

/** Anyone edits any review, except a read-only viewer, who edits only their own. */
export const canEditReview = (access: Access | undefined, smokedBy: string | null, userId: string | undefined): boolean =>
  !isReadOnly(access) || (smokedBy != null && smokedBy === userId);
