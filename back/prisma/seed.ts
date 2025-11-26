import { PrismaClient } from '../src/generated/prisma/client'

const prisma = new PrismaClient();

async function main() {
  // -----------------------------
  // Création de livres
  // -----------------------------
  const books = await prisma.book.createMany({
    data: [
      { title: "Fondation", author: "Isaac Asimov", price: 15.5, quantity: 8 },
      { title: "1984", author: "George Orwell", price: 12.0, quantity: 5 },
      { title: "Harry Potter à l'école des sorciers", author: "J.K. Rowling", price: 18.0, quantity: 12 }
    ]
  });

  console.log("Livres créés !");

  // -----------------------------
  // Création de clients
  // -----------------------------
  const customers = await prisma.customer.createMany({
    data: [
      { first_name: "Dupont", last_name: "Jean", address: "12 rue de Paris, 75001 Paris", email: "jean.dupont@example.com" },
      { first_name: "Martin", last_name: "Sophie", address: "45 avenue Victor Hugo, 75016 Paris", email: "sophie.martin@example.com" },
      { first_name: "Durand", last_name: "Pierre", address: "78 boulevard Saint-Germain, 75005 Paris", email: "pierre.durand@example.com" }
    ]
  });

  console.log("Clients créés !");

  // -----------------------------
  // Création de commandes et lignes
  // -----------------------------
  const commandes = [];

  // Commande 1
  const c1 = await prisma.command.create({
    data: {
      customer_id: 1,
      status: "en cours",
      total_price: 0, // on peut calculer ensuite
      lignes: {
        create: [
          { book_id: 1, command_quantity: 2 },
          { book_id: 2, command_quantity: 1 }
        ]
      }
    },
    include: { lignes: true } // attention à la casse
  });
  commandes.push(c1);

  // Commande 2
  const c2 = await prisma.command.create({
    data: {
      customer_id: 2,
      status: "terminée",
      total_price: 0,
      lignes: {
        create: [
          { book_id: 1, command_quantity: 1 },
          { book_id: 3, command_quantity: 3 }
        ]
      }
    },
    include: { lignes: true }
  });
  commandes.push(c2);

  // Calcul des prix_totaux pour chaque commande
  for (const cmd of commandes) {
    let total = 0;
    for (const ligne of cmd.lignes) {
      const book = await prisma.book.findUnique({ where: { id: ligne.book_id } });
      if (book) total += book.price * ligne.command_quantity;
    }
    await prisma.command.update({
      where: { id: cmd.id },
      data: { total_price: total }
    });
  }

  console.log("Commandes créées et prix totaux calculés !");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
