import db from "#db/client";
import { createEmployee } from "#db/queries/employees";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
  await createEmployee({
    name: "Brandon Lee",
    birthday: "1965-02-01",
    salary: 100000
  });

  await createEmployee({
    name: "Tom Cruise",
    birthday: "1962-07-03",
    salary: 200000
  });

  await createEmployee({
    name: "Jason Statham",
    birthday: "1967-07-26",
    salary: 300000
  });

  await createEmployee({
    name: "Steph Curry",
    birthday: "1988-03-14",
    salary: 400000
  });

  await createEmployee({
    name: "Kobe Bryant",
    birthday: "1978-08-23",
    salary: 500000
  });

  await createEmployee({
    name: "Chris Tucker",
    birthday: "1971-08-31",
    salary: 600000
  });

  await createEmployee({
    name: "Vin Diesel",
    birthday: "1967-07-18",
    salary: 700000
  });

  await createEmployee({
    name: "Ryan Reynolds",
    birthday: "1976-08-23",
    salary: 800000
  });

  await createEmployee({
    name: "Jack Black",
    birthday: "1969-08-28",
    salary: 900000
  });

  await createEmployee({
    name: "Kevin Hart",
    birthday: "1979-07-06",
    salary: 1000000
  });
  // TODO
}
