interface Employee {
  id: number;
  name: string;
  position: string;
  salary: number;
}

const employees: Employee[] = [
  { id: 1, name: "Alice", position: "Developer", salary: 30000 },
  { id: 2, name: "Bob", position: "Designer", salary: 28000 },
  { id: 3, name: "Charlie", position: "Manager", salary: 40000 },
];

function findEmployeeByName(name: string): Employee | undefined {
  return employees.find(e => e.name.toLowerCase() === name.toLowerCase());
}

console.log("All Employees:");
employees.forEach(e => {
  console.log(
    `ID: ${e.id}, Name: ${e.name}, Position: ${e.position}, Salary: ${e.salary}`
  );
});

const searchName = "Bob";
const found = findEmployeeByName(searchName);
if (found) {
  console.log(`\nFound Employee: ${found.name}, Position: ${found.position}, Salary: ${found.salary}`);
} else {
  console.log(`\nEmployee with name "${searchName}" not found.`);
}