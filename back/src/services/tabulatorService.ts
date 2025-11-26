import express from 'express';
const router = express.Router();
import { PrismaClient } from '../generated/prisma/client';

const prisma = new PrismaClient();

// Cache des tables
let cachedTables: string[] = [];

// Route pour récupérer les tables (initialisation du cache)
router.get('/tables', async (req, res) => {
  try {
    const tableNames: any = await prisma.$queryRaw`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_type = 'BASE TABLE';
    `;

    const filtered = tableNames
      .map((t: any) => t.table_name)
      .filter((name: string) => !name.startsWith('_prisma'));

    // On stocke dans le cache
    cachedTables = filtered;

    res.json({ tables: filtered });
  } catch (e) {
    console.error("Erreur récupération tables :", e);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// Route pour récupérer les colonnes d'une table
router.get('/columns/:table', async (req, res) => {
  const { table } = req.params;

  // Vérifier que la table est dans le cache
  if (!cachedTables.includes(table)) {
    return res.status(400).json({ error: "Table non autorisée" });
  }

  try {
    const result: any = await prisma.$queryRaw`
      SELECT column_name, data_type
      FROM information_schema.columns
      WHERE table_schema = 'public'
      AND table_name = ${table};
    `;

    const columns = result.map((col: any) => ({
      title: col.column_name,
      field: col.column_name,
      headerFilter: "input",
      editor: col.data_type.includes("int") ? "number" : "input"
    }));

    res.json({ columns });
  } catch (err) {
    console.error("Erreur récupération colonnes :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// Route pour récupérer les données
router.get('/data/:table', async (req, res) => {
  const { table } = req.params;

  // Vérifier que la table est dans le cache
  if (!cachedTables.includes(table)) {
    return res.status(400).json({ error: "Table non autorisée" });
  }

  try {
    const data = await prisma.$queryRawUnsafe(`SELECT * FROM "${table}"`);
    res.json({ data });
  } catch (error) {
    console.error("Erreur récupération données :", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
