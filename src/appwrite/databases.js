import { ID, Query, appwriteConfig, tablesDB } from "./config";

export async function listNotes() {
  const response = await tablesDB.listRows({
    databaseId: appwriteConfig.databaseId,
    tableId: appwriteConfig.notesTableId,
    queries: [Query.orderDesc("$createdAt")],
  });

  return response.rows;
}

export async function createNote(note) {
  return tablesDB.createRow({
    databaseId: appwriteConfig.databaseId,
    tableId: appwriteConfig.notesTableId,
    rowId: ID.unique(),
    data: note,
  });
}

export async function updateNote(rowId, data) {
  return tablesDB.updateRow({
    databaseId: appwriteConfig.databaseId,
    tableId: appwriteConfig.notesTableId,
    rowId,
    data,
  });
}

export async function deleteNote(rowId) {
  return tablesDB.deleteRow({
    databaseId: appwriteConfig.databaseId,
    tableId: appwriteConfig.notesTableId,
    rowId,
  });
}
