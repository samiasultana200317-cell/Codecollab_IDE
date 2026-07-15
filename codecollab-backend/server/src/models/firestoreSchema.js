// firestoreSchema.js
// Firestore is schema-less, so this file is a REFERENCE for what shape each
// collection's documents should have. It mirrors the 6 entities from the
// ER diagram (Software Design Specification). Nothing here is enforced by
// Firestore itself - controllers are responsible for writing data in this shape.

/**
 * Collection: users
 * Doc ID: userId (matches Firebase Auth uid)
 * {
 *   userId: string,       // PK - same as Firebase Auth uid
 *   name: string,
 *   email: string,
 *   role: string,         // "free" | "premium"
 *   createdAt: Timestamp
 * }
 */

/**
 * Collection: projects
 * Doc ID: auto-generated projectId
 * {
 *   projectId: string,    // PK
 *   name: string,
 *   ownerId: string,      // FK -> users.userId
 *   description: string,
 *   createdAt: Timestamp,
 *   updatedAt: Timestamp
 * }
 */

/**
 * Collection: files
 * Doc ID: auto-generated fileId
 * {
 *   fileId: string,       // PK
 *   projectId: string,    // FK -> projects.projectId
 *   name: string,
 *   path: string,         // e.g. "src/index.js"
 *   content: string,
 *   language: string,     // e.g. "javascript"
 *   updatedAt: Timestamp,
 *   updatedBy: string     // FK -> users.userId
 * }
 */

/**
 * Collection: collaborators
 * Doc ID: auto-generated collaboratorId
 * {
 *   collaboratorId: string, // PK
 *   projectId: string,      // FK -> projects.projectId
 *   userId: string,         // FK -> users.userId
 *   role: string,           // "owner" | "editor" | "viewer"
 *   joinedAt: Timestamp
 * }
 */

/**
 * Collection: sessions
 * Doc ID: projectId (one active session doc per project)
 * {
 *   sessionId: string,      // PK
 *   projectId: string,      // FK -> projects.projectId
 *   activeUsers: array,     // [{ userId, name, cursorPosition, color }]
 *   startedAt: Timestamp,
 *   lastActivity: Timestamp
 * }
 */

/**
 * Collection: activityLogs
 * Doc ID: auto-generated logId
 * {
 *   logId: string,        // PK
 *   projectId: string,    // FK -> projects.projectId
 *   userId: string,       // FK -> users.userId
 *   action: string,       // e.g. "file_saved", "joined_session", "project_created"
 *   timestamp: Timestamp
 * }
 */

module.exports = {
  COLLECTIONS: {
    USERS: 'users',
    PROJECTS: 'projects',
    FILES: 'files',
    COLLABORATORS: 'collaborators',
    SESSIONS: 'sessions',
    ACTIVITY_LOGS: 'activityLogs',
  },
};
