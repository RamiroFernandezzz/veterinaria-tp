import bcrypt from "bcryptjs";
import prisma from "./prisma.js";

async function main() {
  const adminEmail = "vet@clinica.com";
  const adminExiste = await prisma.usuario.findUnique({ where: { email: adminEmail } });

  if (!adminExiste) {
    const passwordHash = await bcrypt.hash("123456", 10);
    await prisma.usuario.create({
      data: {
        nombre: "Dr. Fernandez Ramiro",
        email: adminEmail,
        password: passwordHash,
        telefono: "2657-000000",
        rol: "ADMIN",
      },
    });
  }

  const serviciosIniciales = [
    {
      nombre: "Consulta Clínica General",
      descripcion: "Revisión completa, control de signos vitales y diagnóstico inicial.",
      precio: 18000,
      duracionMin: 30,
    },
    {
      nombre: "Vacunación y Desparasitación",
      descripcion: "Aplicación de vacunas de calendario y control antiparasitario.",
      precio: 22000,
      duracionMin: 20,
    },
    {
      nombre: "Baño y Peluquería Canina/Felina",
      descripcion: "Baño sanitario, cepillado, corte de uñas y limpieza de oídos.",
      precio: 25000,
      duracionMin: 60,
    },
    {
      nombre: "Análisis Clínicos y Laboratorio",
      descripcion: "Hemograma, bioquímica básica y estudios preventivos.",
      precio: 32000,
      duracionMin: 30,
    },
  ];

  for (const srv of serviciosIniciales) {
    const yaExiste = await prisma.servicio.findFirst({ where: { nombre: srv.nombre } });
    if (!yaExiste) {
      await prisma.servicio.create({ data: srv });
    }
  }

  console.log("Seed completado: admin (vet@clinica.com / 123456) y servicios cargados.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });