/**
 * Dirty Dozen Security Assertion Suite for firestore.rules
 * Targets: /users/{userId} and all private subcollections
 */
export const dirtyDozenCases = [
  { id: 1, name: 'Unauthenticated read on /users/student1', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Cross-user read on /users/otherUid', expected: 'PERMISSION_DENIED' },
  { id: 3, name: 'Unverified email user write on /users/{uid}', expected: 'PERMISSION_DENIED' },
  { id: 4, name: 'Shadow field injection (isAdmin: true) on /users/{uid}', expected: 'PERMISSION_DENIED' },
  { id: 5, name: 'Identity spoofing (uid !== auth.uid) on create', expected: 'PERMISSION_DENIED' },
  { id: 6, name: 'Forged client timestamp on create', expected: 'PERMISSION_DENIED' },
  { id: 7, name: 'Oversized 1.5KB document ID path poisoning', expected: 'PERMISSION_DENIED' },
  { id: 8, name: 'Invalid theme enum value', expected: 'PERMISSION_DENIED' },
  { id: 9, name: 'Mutation of immutable createdAt/uid on update', expected: 'PERMISSION_DENIED' },
  { id: 10, name: 'Tampering completed examResults via update', expected: 'PERMISSION_DENIED' },
  { id: 11, name: 'Subcollection write with mismatched ownerId', expected: 'PERMISSION_DENIED' },
  { id: 12, name: 'Blanket list query on /users collection', expected: 'PERMISSION_DENIED' }
];
